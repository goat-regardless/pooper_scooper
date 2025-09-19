import React from 'react'
import { Link } from 'react-router-dom'
export default function Button({children, to, onClick, variant='primary', size='md', className=''}){
  const base='inline-flex items-center justify-center rounded-2xl font-semibold shadow-sm transition-all active:scale-[.98]'
  const sizes={sm:'px-3 py-2 text-sm',md:'px-4 py-2 text-base',lg:'px-5 py-3 text-lg'}[size]
  const variants={primary:'bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-300',
                  outline:'bg-white text-emerald-700 ring-1 ring-emerald-300 hover:bg-emerald-50',
                  ghost:'bg-transparent text-emerald-700 hover:bg-emerald-50'}[variant]
  const cls=`${base} ${sizes} ${variants} ${className}`
  return to ? <Link to={to} className={cls} onClick={onClick}>{children}</Link> : <button className={cls} onClick={onClick}>{children}</button>
}
