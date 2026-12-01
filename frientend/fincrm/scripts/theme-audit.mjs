import { spawn } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const require = createRequire(import.meta.url)
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const baseUrl = process.env.THEME_AUDIT_BASE_URL || 'http://127.0.0.1:5173'
const browserExecutable = process.env.THEME_AUDIT_BROWSER_CHANNEL
const username = process.env.THEME_AUDIT_USERNAME
const password = process.env.THEME_AUDIT_PASSWORD
const outputDirectory = path.join(projectRoot, 'theme-audit')
const axeOnly = process.argv.includes('--axe-only')
const sizes = [
  { name: '1440x900', viewport: { width: 1440, height: 900 } },
  { name: '390x844', viewport: { width: 390, height: 844 } },
]
const publicRoutes = [
  ['home', '/'], ['plans', '/plans'], ['free-demo', '/demo'], ['about', '/about'],
  ['contact', '/contact'], ['user-manual', '/user-manual'], ['sign-in', '/login'],
  ['registration', '/login?registration_token=theme-audit'], ['enterprise-checkout', '/?enterprise_checkout=1'],
  ['terms', '/terms'], ['privacy', '/privacy-policy'], ['faqs', '/faqs'], ['not-found', '/not-found'],
  ['theme-tokens', '/dev/theme'],
]
const violations = []
const runtimeErrors = []
let server
let startedServer = false

async function waitForServer() {
  const deadline = Date.now() + 60_000
  while (Date.now() < deadline) {
    if (server?.exitCode !== null) throw new Error('Vite stopped before the audit could begin.')
    try {
      const response = await fetch(baseUrl)
      if (response.ok) return
    } catch { /* The dev server is still starting. */ }
    await new Promise((resolve) => setTimeout(resolve, 400))
  }
  throw new Error(`Timed out waiting for ${baseUrl}.`)
}

async function runColorContrast(page, routeName, theme, appPage = false) {
  const result = await page.evaluate(async () => {
    const audit = await window.axe.run(document, {
      runOnly: { type: 'rule', values: ['color-contrast'] },
    })
    return audit.violations.flatMap((violation) => violation.nodes.map((node) => ({
      target: node.target.join(', '),
      summary: node.failureSummary?.replace(/\s+/g, ' ').trim() || violation.help,
    })))
  })
  for (const violation of result) {
    violations.push(`${appPage ? 'app/' : ''}${routeName} ${theme}: ${violation.target} — ${violation.summary}`)
  }
}

async function captureRoute(page, routeName, routePath, theme) {
  await page.setViewportSize(sizes[0].viewport)
  await page.goto(new URL(routePath, baseUrl).href, { waitUntil: 'domcontentloaded', timeout: 30_000 })
  await page.locator('#root').waitFor({ state: 'attached' })
  await page.waitForTimeout(350)
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
  await runColorContrast(page, routeName, theme)

  for (const size of sizes) {
    await page.setViewportSize(size.viewport)
    await page.waitForTimeout(100)
    if (!axeOnly) {
      const file = path.join(outputDirectory, `${routeName}-${theme}-${size.name}.png`)
      await page.screenshot({ path: file, fullPage: true, animations: 'disabled' })
    }
  }

  if (routeName === 'sign-in') {
    await page.goto(new URL('/login', baseUrl).href, { waitUntil: 'domcontentloaded' })
    await page.locator('.forgot-password-link').click()
    await page.waitForTimeout(150)
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
    await runColorContrast(page, 'forgot-password', theme)
    for (const size of sizes) {
      await page.setViewportSize(size.viewport)
      if (!axeOnly) await page.screenshot({ path: path.join(outputDirectory, `forgot-password-${theme}-${size.name}.png`), fullPage: true, animations: 'disabled' })
    }
  }
}

function appNavigationSelector() {
  return '.records-nav-toggle, .app-nav-item, .main-nav button:not(.theme-toggle)'
}

async function openMobileNavigation(page) {
  const toggle = page.locator('.mobile-menu-toggle').first()
  if (await toggle.isVisible().catch(() => false) && await toggle.getAttribute('aria-expanded') !== 'true') await toggle.click()
}

async function clickAppNavigationItem(page, label, sizeName) {
  if (sizeName === '390x844') await openMobileNavigation(page)

  const recordItem = page.locator('.records-nav-menu .app-nav-item').filter({ hasText: label }).first()
  if (await recordItem.count()) {
    const recordsToggle = page.locator('.records-nav-toggle').first()
    if (await recordsToggle.getAttribute('aria-expanded') !== 'true') await recordsToggle.click()
    await recordItem.waitFor({ state: 'visible', timeout: 5_000 })
    await recordItem.click({ timeout: 12_000 })
    return
  }

  await page.locator(appNavigationSelector()).filter({ hasText: label }).first().click({ timeout: 12_000 })
}

async function auditLoggedInApp(context, theme) {
  const page = await context.newPage()
  page.on('pageerror', (error) => runtimeErrors.push(`app ${theme}: ${error.message}`))
  await page.goto(new URL('/login', baseUrl).href, { waitUntil: 'domcontentloaded' })
  await page.locator('input[autocomplete="username"]').waitFor({ timeout: 20_000 })
  await page.locator('input[autocomplete="username"]').fill(username)
  await page.locator('input[type="password"]').first().fill(password)
  await page.locator('.public-auth form button[type="submit"]').first().click()
  await page.locator('.app-layout').waitFor({ timeout: 45_000 })
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
  const nav = page.locator(appNavigationSelector())
  const labels = [...new Set((await nav.allTextContents()).map((value) => value.replace(/\s+/g, ' ').trim()).filter(Boolean))]

  for (const label of labels) {
    const routeName = `app-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
    for (const size of sizes) {
      await page.setViewportSize(size.viewport)
      await clickAppNavigationItem(page, label, size.name)
      await page.waitForTimeout(350)
      if (size.name === '1440x900') await runColorContrast(page, routeName, theme, true)
      if (!axeOnly) await page.screenshot({ path: path.join(outputDirectory, `${routeName}-${theme}-${size.name}.png`), fullPage: true, animations: 'disabled' })
    }
  }
  await page.close()
}

function mockProfile(roleCode) {
  const hierarchyLevel = roleCode === 'super_admin' ? 100 : 90
  const role = { code: roleCode, name: roleCode === 'super_admin' ? 'Super administrator' : 'Organization administrator', hierarchy_level: hierarchyLevel }
  const isSuperuser = roleCode === 'super_admin'
  return {
    user: { id: 1, username: 'Theme audit', first_name: 'Theme', last_name: 'Audit', is_superuser: isSuperuser },
    organization: { id: 1, name: 'Audit organization' },
    role,
    available_roles: [role],
    permissions: ['*'],
    is_superuser: isSuperuser,
  }
}

async function auditMockedApp(browser, theme, roleCode) {
  const profile = mockProfile(roleCode)
  const payload = {
    username: profile.user.username,
    hierarchy_level: profile.role.hierarchy_level,
    role: roleCode,
    is_superuser: profile.is_superuser,
  }
  const token = `audit.${Buffer.from(JSON.stringify(payload)).toString('base64url')}.fixture`
  const context = await browser.newContext({ viewport: sizes[0].viewport, colorScheme: theme, reducedMotion: 'reduce' })
  await context.addInitScript(({ selectedTheme, accessToken, selectedRole }) => {
    localStorage.setItem('auron_theme', selectedTheme)
    localStorage.setItem('fincrm_access', accessToken)
    localStorage.setItem('fincrm_refresh', 'theme-audit-fixture')
    localStorage.setItem('fincrm_active_role', selectedRole)
    sessionStorage.setItem('auron_website_intro_seen', 'true')
  }, { selectedTheme: theme, accessToken: token, selectedRole: roleCode })
  await context.route('**/api/v1/**', async (route) => {
    const request = route.request()
    const headers = {
      'access-control-allow-origin': new URL(baseUrl).origin,
      'access-control-allow-credentials': 'true',
      'access-control-allow-headers': 'authorization,content-type,x-active-role',
      'access-control-allow-methods': 'GET,POST,PATCH,DELETE,OPTIONS',
      'content-type': 'application/json',
    }
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers })
    const requestUrl = new URL(request.url())
    const body = requestUrl.pathname.endsWith('/auth/me/')
      ? profile
      : requestUrl.pathname.endsWith('/pipeline/')
        ? { total_leads: 0, total_value: 0, payments_in_range: 0, payments_this_month: 0, paid: 0, overdue: 0, leads: [] }
      : request.method() === 'GET'
        ? { count: 0, next: null, previous: null, results: [] }
        : { success: true }
    return route.fulfill({ status: 200, headers, body: JSON.stringify(body) })
  })

  const page = await context.newPage()
  page.on('pageerror', (error) => runtimeErrors.push(`mocked app ${roleCode} ${theme}: ${error.message}`))
  await page.goto(new URL('/', baseUrl).href, { waitUntil: 'domcontentloaded' })
  await page.locator('.app-layout').waitFor({ timeout: 30_000 })
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
  const labels = [...new Set((await page.locator(appNavigationSelector()).allTextContents()).map((value) => value.replace(/\s+/g, ' ').trim()).filter(Boolean))]

  for (const label of labels) {
    const routeName = `app-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
    for (const size of sizes) {
      await page.setViewportSize(size.viewport)
      await clickAppNavigationItem(page, label, size.name)
      await page.waitForTimeout(350)
      if (size.name === '1440x900') await runColorContrast(page, routeName, theme, true)
      if (!axeOnly) await page.screenshot({ path: path.join(outputDirectory, `${routeName}-${theme}-${size.name}.png`), fullPage: true, animations: 'disabled' })
    }
  }

  if (roleCode === 'super_admin') {
    for (const size of sizes) {
      await page.setViewportSize(size.viewport)
      if (size.name === '390x844') await openMobileNavigation(page)
      await page.locator('.profile-settings-button').click()
      await page.waitForTimeout(350)
      if (size.name === '1440x900') await runColorContrast(page, 'app-settings', theme, true)
      if (!axeOnly) await page.screenshot({ path: path.join(outputDirectory, `app-settings-${theme}-${size.name}.png`), fullPage: true, animations: 'disabled' })
    }
  }
  await page.close()
  await context.close()
}

async function main() {
  await fs.mkdir(outputDirectory, { recursive: true })
  if (!process.env.THEME_AUDIT_BASE_URL) {
    const parsed = new URL(baseUrl)
    server = spawn(process.execPath, [
      path.join(projectRoot, 'node_modules/vite/bin/vite.js'), '--host', parsed.hostname,
      '--port', parsed.port || '5173', '--strictPort',
    ], {
      cwd: projectRoot,
      env: {
        ...process.env,
        FRONTEND_URL: baseUrl,
        BACKEND_URL: process.env.BACKEND_URL || 'http://127.0.0.1:8000',
      },
      stdio: 'inherit',
    })
    startedServer = true
    await waitForServer()
  }

  let browser
  try {
    browser = await chromium.launch(browserExecutable ? { channel: browserExecutable } : {})
  } catch (error) {
    if (browserExecutable) throw error
    try { browser = await chromium.launch({ channel: 'chrome' }) } catch {
      throw new Error(`${error.message}\nInstall a browser with "npx playwright install chromium" or set THEME_AUDIT_BROWSER_CHANNEL to an installed Chrome/Edge channel.`)
    }
  }
  try {
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({ viewport: sizes[0].viewport, colorScheme: theme, reducedMotion: 'reduce' })
      await context.addInitScript((selectedTheme) => {
        localStorage.setItem('auron_theme', selectedTheme)
        sessionStorage.setItem('auron_website_intro_seen', 'true')
      }, theme)
      const page = await context.newPage()
      page.on('pageerror', (error) => runtimeErrors.push(`public ${theme}: ${error.message}`))
      for (const [routeName, routePath] of publicRoutes) await captureRoute(page, routeName, routePath, theme)
      await page.close()

      if (username && password) await auditLoggedInApp(context, theme)
      else {
        console.log(`Using fixture API data to audit organization and platform admin app pages in ${theme} mode.`)
        await auditMockedApp(browser, theme, 'org_admin')
        await auditMockedApp(browser, theme, 'super_admin')
      }
      await context.close()
    }
  } finally {
    await browser.close()
  }

  if (axeOnly) console.log('Axe-only pass complete; screenshot files were left unchanged.')
  else console.log(`Screenshots saved to ${path.relative(projectRoot, outputDirectory)}.`)
  const reportPath = path.join(outputDirectory, 'axe-violations.txt')
  await fs.writeFile(reportPath, violations.join('\n'), 'utf8')
  if (runtimeErrors.length) {
    console.error(`Browser runtime errors (${runtimeErrors.length}):\n${runtimeErrors.join('\n')}`)
    process.exitCode = 1
  }
  if (violations.length) {
    const grouped = new Map()
    for (const item of violations) {
      const key = item.split(' — ')[0].replace(/^[^:]+: /, '')
      grouped.set(key, (grouped.get(key) || 0) + 1)
    }
    const summary = [...grouped].sort((a, b) => b[1] - a[1]).map(([key, count]) => `${count} × ${key}`).join('\n')
    console.error(`axe color-contrast violations (${violations.length}, ${grouped.size} unique targets). Full report: ${path.relative(projectRoot, reportPath)}\n${summary}`)
    process.exitCode = 1
  } else {
    console.log('axe color-contrast passed for the audited public pages and any configured app pages.')
  }
}

try {
  await main()
} catch (error) {
  console.error(error.stack || error)
  process.exitCode = 1
} finally {
  if (startedServer && server && server.exitCode === null) server.kill()
}
