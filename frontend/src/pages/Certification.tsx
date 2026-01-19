import React from 'react'
import { useState } from 'react'

export default function Certification(){
  const [score,setScore] = useState(0.82)
  const [res,setRes] = useState<any>(null)
  async function certify(){
    const r = await fetch('http://localhost:8000/cert/readiness?user_id=1&score='+score,{method:'POST'})
    setRes(await r.json())
  }
  return (
    <div style={{padding:24}}>
      <h2>Readiness Certification</h2>
      <input type="number" step="0.01" value={score} onChange={e=>setScore(parseFloat(e.target.value))} />
      <button onClick={certify}>Generate</button>
      {res && <pre>{JSON.stringify(res,null,2)}</pre>}
    </div>
  )
}
