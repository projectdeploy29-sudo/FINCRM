export default function NotFoundPage({ onNavigate }) {
  return <main className="not-found-page">
    <span className="not-found-code">404 · PAGE NOT FOUND</span>
    <h1>That page has moved out of focus.</h1>
    <p>The link may be out of date. Head back to the Auron workspace or explore the plans.</p>
    <div><button type="button" onClick={() => onNavigate('home')}>Back to home</button><button type="button" onClick={() => onNavigate('plans')}>Explore plans</button></div>
  </main>
}
