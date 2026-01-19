
import React, { useState } from 'react'

export default function Learning(){
  const [result, setResult] = useState<any>(null)

  async function go(){
    const payload = {
      assessment: { gaps: { python: 0.2, react: 0.3 } },  // include 'gaps' inside 'assessment'
      project_need: { react: 0.8, typescript: 0.5 }        // skills/levels required by the project
    }

    const res = await fetch('http://localhost:8000/learning/path', {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(payload)
    })
    const data = await res.json()
    setResult(data)
  }

  return (
    <div style={{padding:24}}>
      <h2>Dynamic Learning Path</h2>
      <button onClick={go}>Generate</button>
      {result && <pre>{JSON.stringify(result,null,2)}</pre>}
    </div>
  )
}
