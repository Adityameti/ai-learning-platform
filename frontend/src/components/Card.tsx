
import React from 'react'

export default function Card({
  img, title, children, footer
}: { img?: string, title: string, children?: React.ReactNode, footer?: React.ReactNode }) {
  return (
    <div className="card">
      {img && <div className="img"><img src={img} alt={title} /></div>}
      <div className="body">
        <h3 className="title">{title}</h3>
        <div>{children}</div>
        {footer && <div style={{ marginTop: 10 }}>{footer}</div>}
      </div>
    </div>
  )
}
