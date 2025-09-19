import React, { useState } from 'react'
import Card from '../components/Card.jsx'
import SEO from '../utils/SEO.jsx'

export default function Contact(){
  const [sent, setSent] = useState(false)
  function onSubmit(e){ e.preventDefault(); setSent(true) }
  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10 space-y-6">
      <SEO title="Contact" description="Reach out for quotes and scheduling."/>
      <h1 className="text-4xl font-extrabold text-emerald-700">Contact Us</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <Card title="Send a Message">
          {sent ? <p className="text-emerald-700 font-semibold">Thanks—your message was recorded (demo). We’ll reply ASAP.</p> : (
          <form className="space-y-3" onSubmit={onSubmit}>
            <label className="block"><span className="text-sm font-medium text-gray-700">Name</span><input className="mt-1 w-full rounded-xl border border-emerald-200 px-3 py-2" required /></label>
            <label className="block"><span className="text-sm font-medium text-gray-700">Email</span><input type="email" className="mt-1 w-full rounded-xl border border-emerald-200 px-3 py-2" required /></label>
            <label className="block"><span className="text-sm font-medium text-gray-700">Phone</span><input className="mt-1 w-full rounded-xl border border-emerald-200 px-3 py-2" /></label>
            <label className="block"><span className="text-sm font-medium text-gray-700">Message</span><textarea className="mt-1 w-full rounded-xl border border-emerald-200 px-3 py-2" rows="5" required /></label>
            <button className="inline-flex items-center justify-center rounded-2xl bg-emerald-600 px-5 py-3 text-white font-semibold hover:bg-emerald-700" type="submit">Send</button>
          </form>)}
        </Card>
        <Card title="Details">
          <p className="text-gray-700">Email: hello@pooperscoopers.example</p>
          <p className="text-gray-700">Phone: (555) 555‑0123</p>
          <p className="text-gray-700">Instagram · Facebook · X — add your links</p>
          <div className="mt-3 rounded-xl bg-emerald-50 border border-emerald-100 p-4"><p className="text-sm text-gray-600">Map placeholder — embed Google Maps when ready.</p></div>
        </Card>
      </div>
    </div>
  )
}
