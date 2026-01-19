import React from 'react'
import { Link } from 'react-router-dom'
export default function App(){
  return (
    <div style={{padding:24}}>
      <h1>Enterprise AI Learning — Demo</h1>
      <ul>
        <li><Link to="/assessment">Day-1 Assessment</Link></li>
        <li><Link to="/learning">Dynamic Learning Path</Link></li>
        <li><Link to="/simulation">Project Task Simulation</Link></li>
        <li><Link to="/cert">Readiness Certification</Link></li>
      </ul>
    </div>
  )
}
