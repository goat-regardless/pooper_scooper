import React from 'react'
import Card from '../components/Card.jsx'
import SEO from '../utils/SEO.jsx'

export default function About(){
  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10 space-y-6">
      <SEO title="About" description="Our story, mission and values."/>
      <h1 className="text-4xl font-extrabold text-emerald-700">About Pooper Scoopers</h1>
      <Card title="Our Mission" subtitle="Cleaner yards. Happier communities.">
        <p className="text-gray-700">We’re a local, eco‑friendly team obsessed with reliability and great service. Our goal is to remove the mess and give families & communities their outdoor spaces back.</p>
      </Card>
      <Card title="Values">
        <ul className="list-disc pl-5 text-gray-700 space-y-1">
          <li>Respect for pets, people, and places</li>
          <li>Eco‑conscious choices in bags, detergents, and routing</li>
          <li>On‑time, every time</li>
          <li>Simple, transparent pricing</li>
        </ul>
      </Card>
      <Card title="Coverage">
        <p className="text-gray-700">We service single‑family homes, HOAs, apartment communities, parks and dog runs. Ask us about weekly, twice‑weekly, and event cleanups.</p>
      </Card>
    </div>
  )
}
