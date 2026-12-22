import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import ReuiBoard from './ReuiBoard'
import './App.css'

type ColumnName = 'TODO' | 'IN_PROGRESS' | 'TESTING' | 'DONE'
type Task = {
  id: number; title: string; description?: string; priority: string; assignee?: string;
  createdAt: string; dueDate?: string; labels: string[]; column: ColumnName; position: number;
  comments: {id:number; body:string; createdAt:string}[];
}
async function api(path:string, options?:RequestInit) {
  const response = await fetch(`/api${path}`, {
    ...options,
    headers: {'Content-Type':'application/json', ...(options?.headers||{})},
  })
  if (!response.ok) throw new Error(await response.text() || `Request failed (${response.status})`)
  if (response.status === 204) return null
  return response.json()
}

type Theme = 'light' | 'dark'
const THEME_STORAGE_KEY = 'kanban-theme'

function systemTheme(): Theme {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function initialTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Storage may be unavailable; fall back to the system preference.
  }
  return systemTheme()
}

function App() {
  const [theme,setTheme]=useState<Theme>(initialTheme)
  const [tasks,setTasks]=useState<Task[]>([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')
  const [notice,setNotice]=useState('')
  const [selected,setSelected]=useState<Task|null>(null)
  const [editing,setEditing]=useState<Task|null>(null)
  const [creating,setCreating]=useState(false)

  useEffect(()=>{
    document.documentElement.classList.toggle('dark',theme==='dark')
  },[theme])

  const load=async()=>{setLoading(true);setError('');try{const board=await api('/board');setTasks(board.tasks)}catch(e){setError(e instanceof Error?e.message:'Could not load board')}finally{setLoading(false)}}
  useEffect(()=>{load()},[])

  const selectTheme=(nextTheme:Theme)=>{
    setTheme(nextTheme)
    try { window.localStorage.setItem(THEME_STORAGE_KEY,nextTheme) } catch {
      // Theme switching remains usable when storage is unavailable.
    }
  }

  const removeTask=async(task:Task)=>{
    if(!confirm(`Delete "${task.title}"?`))return
    try{await api(`/tasks/${task.id}`,{method:'DELETE'});setSelected(null);await load()}catch(e){setNotice(e instanceof Error?e.message:'Could not delete task')}
  }

  return (
    <main>
      <header className="topbar">
        <div><p className="eyebrow">Project board</p><h1>Kanban</h1></div>
        <div className="actions">
          <div className="theme-control" role="group" aria-label="Theme">
            <button type="button" aria-pressed={theme==='light'} onClick={()=>selectTheme('light')}>Light</button>
            <button type="button" aria-pressed={theme==='dark'} onClick={()=>selectTheme('dark')}>Dark</button>
          </div>
          <button onClick={load}>Refresh</button><button className="primary" onClick={()=>setCreating(true)}>New task</button>
        </div>
      </header>
      {notice && <div className="notice" role="alert">{notice}</div>}
      {loading ? <div className="state">Loading board…</div> : error ? <div className="state error">{error}<button onClick={load}>Retry</button></div> :
        <ReuiBoard tasks={tasks} onOpen={setSelected} onNotice={setNotice}/>}
      {(creating||editing)&&<TaskForm task={editing||undefined} defaultColumn={editing?.column||'TODO'} onClose={()=>{setCreating(false);setEditing(null)}} onSaved={()=>{setCreating(false);setEditing(null);load()}}/>}
      {selected&&<TaskDetail task={selected} onClose={()=>setSelected(null)} onEdit={()=>{setEditing(selected);setSelected(null)}} onDelete={()=>removeTask(selected)} onChanged={load}/>}
    </main>
  )
}

function TaskForm({task,defaultColumn,onClose,onSaved}:{task?:Task;defaultColumn:ColumnName;onClose:()=>void;onSaved:()=>void}) {
  const [title,setTitle]=useState(task?.title||''); const [description,setDescription]=useState(task?.description||'')
  const [priority,setPriority]=useState(task?.priority||'MEDIUM'); const [assignee,setAssignee]=useState(task?.assignee||'')
  const [dueDate,setDueDate]=useState(task?.dueDate||''); const [labels,setLabels]=useState(task?.labels.join(',')||'')
  const [column,setColumn]=useState<ColumnName>(task?.column||defaultColumn); const [error,setError]=useState('')
  const submit=async(e:FormEvent)=>{e.preventDefault();try{await api(task?`/tasks/${task.id}`:'/tasks',{method:task?'PUT':'POST',body:JSON.stringify({title,description,priority,assignee,dueDate:dueDate||null,labels,column})});onSaved()}catch(e){setError(e instanceof Error?e.message:'Could not save task')}}
  return <div className="modal-backdrop" onMouseDown={onClose}><form className="modal" onSubmit={submit} onMouseDown={e=>e.stopPropagation()}>
    <div className="modal-head"><h2>{task?'Edit task':'New task'}</h2><button type="button" onClick={onClose}>×</button></div>
    {error&&<p className="form-error">{error}</p>}
    <label>Title<input required value={title} onChange={e=>setTitle(e.target.value)}/></label>
    <label>Description<textarea value={description} onChange={e=>setDescription(e.target.value)}/></label>
    <div className="form-grid"><label>Priority<select value={priority} onChange={e=>setPriority(e.target.value)}>{['LOW','MEDIUM','HIGH','CRITICAL'].map(p=><option key={p}>{p}</option>)}</select></label>
    <label>Column<select value={column} onChange={e=>setColumn(e.target.value as ColumnName)}>{['TODO','IN_PROGRESS','TESTING','DONE'].map(c=><option key={c} value={c}>{c.replace('_',' ')}</option>)}</select></label></div>
    <div className="form-grid"><label>Assignee<input value={assignee} onChange={e=>setAssignee(e.target.value)}/></label><label>Due date<input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)}/></label></div>
    <label>Labels (comma separated)<input value={labels} onChange={e=>setLabels(e.target.value)}/></label>
    <div className="modal-actions"><button type="button" onClick={onClose}>Cancel</button><button className="primary" type="submit">Save</button></div>
  </form></div>
}

function TaskDetail({task,onClose,onEdit,onDelete,onChanged}:{task:Task;onClose:()=>void;onEdit:()=>void;onDelete:()=>void;onChanged:()=>void}) {
  const [body,setBody]=useState('')
  const add=async()=>{if(!body.trim())return;await api(`/tasks/${task.id}/comments`,{method:'POST',body:JSON.stringify({body})});setBody('');onChanged()}
  const removeComment=async(id:number)=>{await api(`/comments/${id}`,{method:'DELETE'});onChanged()}
  return <div className="modal-backdrop" onMouseDown={onClose}><aside className="detail" onMouseDown={e=>e.stopPropagation()}>
    <div className="modal-head"><h2>{task.title}</h2><button onClick={onClose}>×</button></div>
    <p>{task.description||'No description'}</p>
    <dl><div><dt>Priority</dt><dd>{task.priority}</dd></div><div><dt>Assignee</dt><dd>{task.assignee||'Unassigned'}</dd></div><div><dt>Created</dt><dd>{new Date(task.createdAt).toLocaleString()}</dd></div><div><dt>Due</dt><dd>{task.dueDate||'—'}</dd></div></dl>
    <h3>Comments</h3><div className="comments">{task.comments.map(c=><div key={c.id}><p>{c.body}</p><small>{new Date(c.createdAt).toLocaleString()}</small><button onClick={()=>removeComment(c.id)}>Delete</button></div>)}</div>
    <div className="comment-add"><textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Add comment"/><button onClick={add}>Add comment</button></div>
    <div className="modal-actions"><button className="danger" onClick={onDelete}>Delete</button><button onClick={onEdit}>Edit</button></div>
  </aside></div>
}

export default App
