import { useEffect, useState } from 'react'
import { unwrapList } from '../api'
import RecordForm from './RecordForm'
import LoadingSkeleton from './LoadingSkeleton'
import { Button, DataTable, EmptyState, PageHeader, StatusBadge } from './ui'

async function fetchTodayData(api) {
  const [taskRows, followupRows] = await Promise.all([api.get('/tasks/my-tasks/'), api.get('/followups/today/')])
  const now = new Date()
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  return {
    tasks: unwrapList(taskRows).filter((task) => task.status !== 'COMPLETED' && task.status !== 'CANCELLED' && String(task.due_date || '').slice(0, 10) <= today),
    followups: unwrapList(followupRows),
  }
}

export default function TodayPage({ api }) {
  const [tasks, setTasks] = useState([])
  const [followups, setFollowups] = useState([])
  const [completingFollowup, setCompletingFollowup] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(true)
  async function load() {
    setBusy(true); setError('')
    try { const result = await fetchTodayData(api); setTasks(result.tasks); setFollowups(result.followups) }
    catch (exception) { setError(exception.message) }
    finally { setBusy(false) }
  }
  useEffect(() => {
    let active = true
    fetchTodayData(api).then((result) => {
      if (active) { setTasks(result.tasks); setFollowups(result.followups) }
    }).catch((exception) => { if (active) setError(exception.message) }).finally(() => { if (active) setBusy(false) })
    return () => { active = false }
  }, [api])
  async function completeFollowup(row, payload) {
    const collection=row.kind==='customer'?'customers':'leads'
    await api.patch(`/followups/${collection}/${row.id}/`,{...payload,status:'COMPLETED'})
    setCompletingFollowup(null)
    await load()
  }
  async function transitionTask(row,status) {
    try { await api.post(`/tasks/${row.id}/transition/`,{status}); await load() } catch (exception) { setError(exception.message) }
  }
  return <section className="page">
    <PageHeader title="Tasks and follow-ups" subtitle="Stay on top of today’s assigned work." actions={<Button onClick={load} disabled={busy}>Refresh today</Button>} />
    {error && <p role="alert">{error}</p>}
    <h3>Today’s follow-ups</h3>
    {busy && followups.length === 0 ? <LoadingSkeleton variant="table" label="Loading today's follow-ups" /> : <DataTable className="today-data-table" showEmpty={!followups.length} emptyState={<EmptyState title="No follow-ups due today" description="Newly assigned follow-ups will appear here." />}>
      {followups.length > 0 && <div className="table-wrap"><table><thead><tr><th>Type</th><th>Record</th><th>Scheduled</th><th>Notes</th><th>Action</th></tr></thead><tbody>{followups.map((row) => <tr key={`${row.kind}-${row.id}`}><td data-label="Type"><StatusBadge status={row.followup_type}>{row.followup_type}</StatusBadge></td><td data-label="Record">{row.contact_name || row.contact_record_code || row.kind}</td><td data-label="Scheduled">{new Date(row.scheduled_at).toLocaleString()}</td><td data-label="Notes">{row.notes || '—'}</td><td data-label="Action"><button type="button" onClick={() => setCompletingFollowup(row)}>Mark complete</button></td></tr>)}</tbody></table></div>}
    </DataTable>}
    {completingFollowup && <RecordForm key={`complete-followup-${completingFollowup.id}`} fields={[{ name: 'outcome', label: 'Outcome', type: 'textarea', required: true }]} initial={{}} api={api} title="Complete follow-up" submitLabel="Mark complete" onCancel={() => setCompletingFollowup(null)} onSubmit={(payload) => completeFollowup(completingFollowup, payload)} />}
    <h3>Tasks due today or overdue</h3>
    {busy && tasks.length === 0 ? <LoadingSkeleton variant="table" label="Loading today's tasks" /> : <DataTable className="today-data-table" showEmpty={!tasks.length} emptyState={<EmptyState title="No tasks due today" description="Tasks due today or overdue will appear here." />}>
      {tasks.length > 0 && <div className="table-wrap"><table><thead><tr><th>Task</th><th>Status</th><th>Due</th><th>Priority</th><th>Action</th></tr></thead><tbody>{tasks.map((row) => <tr key={row.id}><td data-label="Task">{row.title}</td><td data-label="Status"><StatusBadge status={row.status}>{row.status}</StatusBadge></td><td data-label="Due">{row.due_date}</td><td data-label="Priority"><StatusBadge tone={row.priority === 'HIGH' ? 'warning' : 'neutral'}>{row.priority}</StatusBadge></td><td data-label="Action">{row.status==='PENDING' ? <button type="button" onClick={() => transitionTask(row,'IN_PROGRESS')}>Start task</button> : row.status==='IN_PROGRESS' ? <button type="button" onClick={() => transitionTask(row,'COMPLETED')}>Complete task</button> : null}</td></tr>)}</tbody></table></div>}
    </DataTable>}
  </section>
}
