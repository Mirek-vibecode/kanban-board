import { useEffect, useState } from 'react'
import {
  Kanban,
  KanbanBoard,
  KanbanColumn,
  KanbanColumnContent,
  KanbanColumnHandle,
  KanbanItem,
  KanbanItemHandle,
  KanbanOverlay,
} from '@/components/reui/kanban'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

export type ColumnName = 'TODO' | 'IN_PROGRESS' | 'TESTING' | 'DONE'
export type BoardTask = {
  id: number
  title: string
  description?: string
  priority: string
  assignee?: string
  createdAt: string
  dueDate?: string
  labels: string[]
  column: ColumnName
  position: number
  comments: {id:number; body:string; createdAt:string}[]
}

const titles: Record<ColumnName,string> = {
  TODO:'To Do', IN_PROGRESS:'In Progress', TESTING:'Testing', DONE:'Done',
}

async function api(path:string, options?:RequestInit) {
  const response=await fetch(`/api${path}`,{...options,headers:{'Content-Type':'application/json',...(options?.headers||{})}})
  if(!response.ok) throw new Error(await response.text() || `Request failed (${response.status})`)
  if(response.status===204) return null
  return response.json()
}

interface ReuiBoardProps {
  tasks: BoardTask[]
  onOpen:(task:BoardTask)=>void
  onNotice:(message:string)=>void
}

function TaskCard({task,onOpen,isOverlay=false}:{task:BoardTask;onOpen:(task:BoardTask)=>void;isOverlay?:boolean}) {
  const latest=[...task.comments].sort((a,b)=>b.createdAt.localeCompare(a.createdAt))[0]
  const content=(
    <Card className="reui-task-card">
      <CardContent className="reui-card-content">
        <button className="reui-card-button" onClick={()=>onOpen(task)} aria-label={`Open ${task.title}`}>
          <div className="card-top"><span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>{task.dueDate&&<span className="due">{task.dueDate}</span>}</div>
          <h3>{task.title}</h3>
          {task.labels.length>0&&<div className="labels">{task.labels.map(label=><span key={label}>{label}</span>)}</div>}
          {task.assignee&&<div className="assignee">● {task.assignee}</div>}
          {latest&&<p className="comment-preview">{latest.body}</p>}
        </button>
      </CardContent>
    </Card>
  )
  return <KanbanItem value={String(task.id)}>{isOverlay?content:<KanbanItemHandle>{content}</KanbanItemHandle>}</KanbanItem>
}

function ReuiColumn({value,tasks,onOpen,isOverlay=false}:{value:ColumnName;tasks:BoardTask[];onOpen:(task:BoardTask)=>void;isOverlay?:boolean}) {
  return (
    <KanbanColumn value={value} className="reui-column">
      <Card className="reui-column-card">
        <CardHeader className="reui-column-header">
          <div><h2>{titles[value]}</h2><span className="count">{tasks.length}</span></div>
          {!isOverlay&&<KanbanColumnHandle><span aria-hidden="true">⋮⋮</span></KanbanColumnHandle>}
        </CardHeader>
        <CardContent>
          <KanbanColumnContent value={value} className="reui-card-stack">
            {tasks.map(task=><TaskCard key={task.id} task={task} onOpen={onOpen} isOverlay={isOverlay}/>)}
            {tasks.length===0&&!isOverlay&&<div className="column-empty">Drop a task here</div>}
          </KanbanColumnContent>
        </CardContent>
      </Card>
    </KanbanColumn>
  )
}

export default function ReuiBoard({tasks,onOpen,onNotice}:ReuiBoardProps) {
  const [value,setValue]=useState<Record<ColumnName,BoardTask[]>>({TODO:[],IN_PROGRESS:[],TESTING:[],DONE:[]})
  useEffect(()=>{
    setValue({
      TODO:tasks.filter(t=>t.column==='TODO').sort((a,b)=>a.position-b.position),
      IN_PROGRESS:tasks.filter(t=>t.column==='IN_PROGRESS').sort((a,b)=>a.position-b.position),
      TESTING:tasks.filter(t=>t.column==='TESTING').sort((a,b)=>a.position-b.position),
      DONE:tasks.filter(t=>t.column==='DONE').sort((a,b)=>a.position-b.position),
    })
  },[tasks])

  const save=async(next:Record<ColumnName,BoardTask[]>,previous:Record<ColumnName,BoardTask[]>)=>{
    const payload=Object.fromEntries((Object.keys(next) as ColumnName[]).map(column=>[
      column,next[column].map(task=>task.id),
    ]))
    try {
      await api('/board/order',{method:'PUT',body:JSON.stringify({columns:payload})})
      onNotice('')
    } catch(error) {
      setValue(previous)
      onNotice(error instanceof Error?error.message:'Could not save order')
    }
  }

  return (
    <Kanban
      value={value}
      onValueChange={setValue}
      getItemValue={(task)=>String(task.id)}
      restoreOnCancel
      onValueCommit={(next,meta)=>save(next,meta.previousValue)}
    >
      <KanbanBoard className="reui-board">
        {(Object.keys(value) as ColumnName[]).map(column=><ReuiColumn key={column} value={column} tasks={value[column]} onOpen={onOpen}/>)}
      </KanbanBoard>
      <KanbanOverlay>
        {({value:activeValue,variant})=>{
          if(variant==='column') {
            const column=activeValue as ColumnName
            return <ReuiColumn value={column} tasks={value[column]||[]} onOpen={onOpen} isOverlay/>
          }
          const task=Object.values(value).flat().find(task=>String(task.id)===String(activeValue))
          return task?<TaskCard task={task} onOpen={onOpen} isOverlay/>:null
        }}
      </KanbanOverlay>
    </Kanban>
  )
}
