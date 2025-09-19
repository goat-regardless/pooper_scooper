import React from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import logo from '../assets/logo.svg'

const NavItem=({to,children})=>(
  <NavLink to={to} className={({isActive})=>`px-3 py-2 rounded-xl font-semibold transition-colors ${isActive?'bg-white text-emerald-700':'text-white/90 hover:text-white'}`}>{children}</NavLink>
)

export default function Layout(){
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-emerald-50 to-white">
      <header className="sticky top-0 z-20 bg-emerald-600/95 backdrop-blur shadow-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Pooper Scoopers" className="h-8 w-auto" />
            <span className="sr-only">Pooper Scoopers</span>
          </Link>
          <nav className="flex gap-1">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/about">About</NavItem>
            <NavItem to="/services">Services</NavItem>
            <NavItem to="/blog">Blog</NavItem>
            <NavItem to="/contact">Contact</NavItem>
          </nav>
        </div>
      </header>
      <main className="flex-1"><Outlet/></main>
      <footer className="border-t border-emerald-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-sm text-gray-600">
          <p>© {new Date().getFullYear()} Pooper Scoopers. All rights reserved.</p>
          <div className="flex gap-3">
            <Link className="hover:underline" to="/services">Pricing</Link>
            <Link className="hover:underline" to="/contact">Get a Quote</Link>
            <Link className="hover:underline" to="/about">Our Mission</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
