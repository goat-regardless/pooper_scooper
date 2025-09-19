import React, { useState } from 'react'
import Card from '../components/Card.jsx'
import Button from '../components/Button.jsx'
import SEO from '../utils/SEO.jsx'

const plans = [
  { id:1, name:'One‑Time Deep Clean', price:'$79+', desc:'Great for move‑ins, parties or catch‑up cleans.' },
  { id:2, name:'Weekly Service', price:'$16+/visit', desc:'Most popular. Flexible add‑on sanitizing/odor control.' },
  { id:3, name:'Twice‑Weekly', price:'$28+/wk', desc:'High‑traffic yards, multi‑dog homes.' },
  { id:4, name:'HOA / Community', price:'Custom', desc:'Shared spaces, dog parks, apartment lawns with reports.' },
]
export default function Services(){
  const [submitted, setSubmitted] = useState(false)
  function handleSubmit(e){ e.preventDefault(); setSubmitted(true) }
  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10 space-y-6">
      <SEO title="Services & Pricing" description="Dog waste removal plans and booking."/>
      <h1 className="text-4xl font-extrabold text-emerald-700">Services & Pricing</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {plans.map(p => (
          <Card key={p.id} title={`${p.name} — ${p.price}`}>
            <p className="text-gray-700">{p.desc}</p>
            <div className="mt-3"><Button variant="outline" to="/contact">Ask About This Plan</Button></div>
          </Card>
        ))}
      </div>

      <Card title="Quick Quote" subtitle="Tell us a bit about your property">
        {submitted ? <p className="text-emerald-700 font-semibold">Thanks! We’ll reach out with a quote shortly.</p> : (
        <form className="grid md:grid-cols-2 gap-4" onSubmit={handleSubmit} aria-label="Get a quote form">
          <label className="block"><span className="text-sm font-medium text-gray-700">Name</span><input required className="mt-1 w-full rounded-xl border border-emerald-200 px-3 py-2"/></label>
          <label className="block"><span className="text-sm font-medium text-gray-700">Email</span><input required type="email" className="mt-1 w-full rounded-xl border border-emerald-200 px-3 py-2"/></label>
          <label className="block"><span className="text-sm font-medium text-gray-700">Address / Area</span><input className="mt-1 w-full rounded-xl border border-emerald-200 px-3 py-2"/></label>
          <label className="block"><span className="text-sm font-medium text-gray-700">Dogs</span><select className="mt-1 w-full rounded-xl border border-emerald-200 px-3 py-2"><option>1</option><option>2</option><option>3+</option></select></label>
          <label className="md:col-span-2 block"><span className="text-sm font-medium text-gray-700">Notes</span><textarea rows="4" className="mt-1 w-full rounded-xl border border-emerald-200 px-3 py-2" placeholder="Gate code, preferred day/time, etc."/></label>
          <button className="inline-flex items-center justify-center rounded-2xl bg-emerald-600 px-5 py-3 text-white font-semibold hover:bg-emerald-700" type="submit">Request Quote</button>
        </form>)}
      </Card>
    </div>
  )
}
