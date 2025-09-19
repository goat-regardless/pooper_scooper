import React from 'react'
export default function Card({title, subtitle, children, footer}){
  return (
    <div className="rounded-3xl bg-white shadow-md ring-1 ring-black/5 p-5 md:p-6">
      {title && <div className="mb-3"><h3 className="text-xl md:text-2xl font-bold text-gray-900">{title}</h3>{subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}</div>}
      {children}
      {footer && <div className="mt-4">{footer}</div>}
    </div>
  )
}
