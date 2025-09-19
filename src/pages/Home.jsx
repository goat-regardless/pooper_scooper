import React from 'react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import SEO from '../utils/SEO.jsx'
import hero from '../assets/hero-art.svg'

export default function Home(){
  return (
    <div className="bg-gradient-to-b from-emerald-50 to-white">
      <SEO title="Home" description="Eco-friendly dog waste removal for homes, HOAs, and neighborhoods." />
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.35),transparent_50%)]"></div>
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center rounded-full bg-white/70 ring-1 ring-emerald-200 px-3 py-1 text-sm text-emerald-700 font-semibold">♻️ Eco‑friendly • Reliable • Pet‑safe</span>
            <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900">We scoop the doo, so you can do you.</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl">Weekly, bi‑weekly, and one‑time cleanups for homes, HOAs, apartment communities and parks. Odor‑control add‑ons and sanitizing available.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/services" size="lg">See Pricing</Button>
              <Button to="/contact" variant="outline" size="lg">Get a Free Quote</Button>
            </div>
            <p className="mt-4 text-sm text-gray-600">Serving neighborhoods across your city with 100% satisfaction guarantee.</p>
          </div>
          <img src={hero} alt="" className="aspect-[4/3] rounded-3xl bg-white shadow-lg ring-1 ring-black/5 p-4 w-full object-cover"/>
        </div>
      </section>

      {/* Value props */}
      <section className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-6">
        {[
          {title:'HOA & Community Ready', desc:'Bulk service plans with reporting and signage.'},
          {title:'Pet‑Safe & Eco', desc:'Compostable bags, eco detergents, and tidy routes.'},
          {title:'Licensed & Insured', desc:'Background‑checked techs, transparent pricing.'},
        ].map((v,i)=>(
          <div key={i} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-emerald-100">
            <h3 className="font-bold text-lg text-gray-900">{v.title}</h3>
            <p className="mt-2 text-gray-600">{v.desc}</p>
          </div>
        ))}
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 pb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Loved by local pet parents</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {q:'They keep our HOA spotless—worth every penny.',a:'— Dana (HOA Pres.)'},
            {q:'Fast, friendly, and our yard has never been cleaner.',a:'— Mark & Bella'},
            {q:'Signed up the property—residents noticed day one.',a:'— Jess, Community Manager'},
          ].map((t,i)=>(
            <Card key={i}><p className="text-gray-800">“{t.q}”</p><p className="mt-3 text-sm text-gray-500">{t.a}</p></Card>
          ))}
        </div>
      </section>
    </div>
  )
}
