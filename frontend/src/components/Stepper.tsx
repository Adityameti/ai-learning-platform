
import React from 'react'

export default function Stepper({ count, active }: { count: number, active: number }) {
  return (
    <div className="stepper">
      {Array.from({ length: count }, (_, i) => {
        const cls = i < active ? 'step done' : i === active ? 'step active' : 'step'
        return <div key={i} className={cls} />
      })}
    </div>
  )
}
