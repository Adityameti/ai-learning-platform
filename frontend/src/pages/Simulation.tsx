import React from 'react'
import { useEffect, useState } from 'react'

export default function Simulation(){
  const [tasks,setTasks] = useState<any>({})
  const [taskId,setTaskId] = useState('TASK-API-001')
  const [submission,setSubmission] = useState('Design: clean modular; API endpoint; tests included')
  const [scored,setScored] = useState<any>(null)

  useEffect(()=>{ (async()=>{ const r = await fetch('http://localhost:8000/simulation/tasks'); setTasks(await r.json()) })() },[])
  async function submit(){
    const r = await fetch('http://localhost:8000/simulation/submit',{ method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ task_id: taskId, submission_text: submission })})
    setScored(await r.json())
  }

  return (
    <div style={{padding:24}}>
      
      <h2>Project Task Simulation</h2>
      <select value={taskId} onChange={e=>setTaskId(e.target.value)}>
        {Object.keys(tasks).map(k=> <option key={k} value={k}>{k}</option>)}
      </select>
      <br/>
      <textarea rows={5} style={{width:600}} value={submission} onChange={e=>setSubmission(e.target.value)} />
      <br/><button onClick={submit}>Submit</button>
      {scored && <pre>{JSON.stringify(scored,null,2)}</pre>}
    </div>
  )
}
