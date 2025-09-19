import React from 'react'
import Card from '../components/Card.jsx'
import SEO from '../utils/SEO.jsx'
const posts=[
  { id:1, title:'Why Waste Removal Matters', excerpt:'How dog waste impacts lawns, waterways and HOAs.' },
  { id:2, title:'Sanitize vs. Deodorize', excerpt:'What we use and why it’s pet‑safe.' },
]
export default function Blog(){
  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10 space-y-6">
      <SEO title="Blog" description="Tips and updates from Pooper Scoopers."/>
      <h1 className="text-4xl font-extrabold text-emerald-700">Blog & Updates</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {posts.map(p => <Card key={p.id} title={p.title}><p className="text-gray-700">{p.excerpt}</p></Card>)}
      </div>
    </div>
  )
}
