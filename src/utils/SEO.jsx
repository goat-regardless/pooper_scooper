import React from 'react'
export default function SEO({title, description}){
  if (title) document.title = `${title} – Pooper Scoopers`
  if (description){
    let meta = document.querySelector('meta[name="description"]')
    if (!meta){ meta = document.createElement('meta'); meta.setAttribute('name','description'); document.head.appendChild(meta) }
    meta.setAttribute('content', description)
  }
  return null
}
