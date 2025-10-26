'use client'

import React, { useState, FormEvent } from 'react'

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <main className="min-h-screen bg-white">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out bg-white/95 backdrop-blur-sm border-b border-gray-100 group/nav data-[scrolled=true]:py-3 data-[scrolled=true]:shadow-sm py-5" data-scrolled="false">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    <div className="flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center space-x-3 transition-all duration-500 group-data-[scrolled=true]/nav:scale-95">
        <div className="w-10 h-10 bg-gradient-to-br from-slate-800 to-slate-600 rounded-lg flex items-center justify-center transition-all duration-500 group-data-[scrolled=true]/nav:w-9 group-data-[scrolled=true]/nav:h-9">
          <svg className="w-6 h-6 text-white transition-all duration-500 group-data-[scrolled=true]/nav:w-5 group-data-[scrolled=true]/nav:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <span className="text-xl font-semibold text-slate-900 tracking-tight transition-all duration-500 group-data-[scrolled=true]/nav:text-lg">
          Elevate Fitness Studio
        </span>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-1">
        <a href="#home" className="px-4 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all duration-300 text-sm font-medium">
          Home
        </a>
        <a href="#services" className="px-4 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all duration-300 text-sm font-medium">
          Training Programs
        </a>
        <a href="#about" className="px-4 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all duration-300 text-sm font-medium">
          Our Coaches
        </a>
        <a href="#pricing" className="px-4 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all duration-300 text-sm font-medium">
          Membership
        </a>
        <a href="#contact" className="ml-3 px-5 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-lg transition-all duration-300 text-sm font-medium shadow-sm hover:shadow">
          Start Your Journey
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button className="md:hidden p-2 text-slate-700 hover:bg-slate-50 rounded-lg transition-all duration-300" aria-label="Toggle menu">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>

    {/* Mobile Menu */}
    <div className="md:hidden mt-4 pt-4 border-t border-gray-100 space-y-1 hidden">
      <a href="#home" className="block px-4 py-3 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all duration-300 text-sm font-medium">
        Home
      </a>
      <a href="#services" className="block px-4 py-3 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all duration-300 text-sm font-medium">
        Training Programs
      </a>
      <a href="#about" className="block px-4 py-3 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all duration-300 text-sm font-medium">
        Our Coaches
      </a>
      <a href="#pricing" className="block px-4 py-3 text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-all duration-300 text-sm font-medium">
        Membership
      </a>
      <a href="#contact" className="block px-4 py-3 bg-slate-900 text-white hover:bg-slate-800 rounded-lg transition-all duration-300 text-sm font-medium text-center shadow-sm mt-2">
        Start Your Journey
      </a>
    </div>
  </div>
</nav>
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
  {/* Animated Gradient Orbs */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }}></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '12s', animationDelay: '4s' }}></div>
  </div>

  {/* Floating Text Elements */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-32 left-12 text-slate-700/30 font-bold text-6xl animate-pulse" style={{ animationDuration: '6s' }}>STRENGTH</div>
    <div className="absolute top-48 right-24 text-slate-700/30 font-bold text-5xl animate-pulse" style={{ animationDuration: '7s', animationDelay: '1s' }}>ENDURANCE</div>
    <div className="absolute bottom-40 left-32 text-slate-700/30 font-bold text-7xl animate-pulse" style={{ animationDuration: '8s', animationDelay: '2s' }}>POWER</div>
    <div className="absolute bottom-56 right-16 text-slate-700/30 font-bold text-5xl animate-pulse" style={{ animationDuration: '9s', animationDelay: '3s' }}>TRANSFORM</div>
  </div>

  {/* Main Content */}
  <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 lg:py-40">
    <div className="max-w-4xl mx-auto text-center">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-8">
        <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
        <span className="text-sm font-medium text-slate-200">Premium Boutique Fitness in Downtown</span>
      </div>

      {/* Main Headline */}
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
        <span className="block text-white mb-2">Elevate Fitness Studio</span>
        <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-pulse" style={{ animationDuration: '4s' }}>
          Small Group Training That Gets Results
        </span>
      </h1>

      {/* Subheadline */}
      <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
        Expert-led HIIT, strength, and mobility classes. Maximum 12 members per session. Real coaching, real community, real progress tracked.
      </p>

      {/* Value Props Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
          <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">12:1</div>
          <div className="text-slate-300 text-sm">Member-to-Coach Ratio</div>
        </div>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
          <div className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">45min</div>
          <div className="text-slate-300 text-sm">High-Intensity Sessions</div>
        </div>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
          <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">6am-8pm</div>
          <div className="text-slate-300 text-sm">Daily Class Schedule</div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <a 
          href="#book-intro" 
          className="group px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
        >
          Book Free Intro Session
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>
        <a 
          href="#schedule" 
          className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300"
        >
          View Class Schedule
        </a>
      </div>

      {/* Social Proof */}
      <div className="mt-16 flex flex-col items-center gap-4">
        <div className="flex -space-x-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-slate-900"></div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-cyan-400 border-2 border-slate-900"></div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-purple-400 border-2 border-slate-900"></div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border-2 border-slate-900"></div>
        </div>
        <p className="text-slate-400 text-sm">
          <span className="text-white font-semibold">Join our community</span> · Classes filling up for January
        </p>
      </div>
    </div>
  </div>

  {/* Bottom Gradient Fade */}
  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent"></div>
</section>
      
      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    {/* Header */}
    <div className="max-w-3xl mb-16">
      <h2 className="text-4xl font-light text-slate-900 mb-4">
        Everything You Need to Reach Your Fitness Goals
      </h2>
      <p className="text-lg text-slate-600 leading-relaxed">
        Elevate Fitness Studio combines expert instruction, premium facilities, and a welcoming community to help you build strength, confidence, and lasting healthy habits.
      </p>
    </div>

    {/* Services Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      
      {/* Card 1 - Classes */}
      <div className="group relative bg-white rounded-lg border border-slate-200 overflow-hidden transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
        <div className="p-8">
          <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-indigo-50 transition-colors duration-300">
            <svg className="w-6 h-6 text-slate-700 group-hover:text-indigo-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-slate-900 mb-3">
            Diverse Class Offerings
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            HIIT, yoga, spin, strength training, barre, and Pilates classes designed for beginners through advanced athletes. Multiple sessions daily from 5:30 AM to 8:00 PM.
          </p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>

      {/* Card 2 - Trainers */}
      <div className="group relative bg-white rounded-lg border border-slate-200 overflow-hidden transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
        <div className="p-8">
          <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-50 transition-colors duration-300">
            <svg className="w-6 h-6 text-slate-700 group-hover:text-purple-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-slate-900 mb-3">
            Certified Expert Trainers
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            NASM, ACE, and ISSA certified instructors with 5+ years experience. Personalized form corrections, modification options, and progress tracking included in every class.
          </p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-purple-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>

      {/* Card 3 - Membership */}
      <div className="group relative bg-white rounded-lg border border-slate-200 overflow-hidden transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
        <div className="p-8">
          <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors duration-300">
            <svg className="w-6 h-6 text-slate-700 group-hover:text-blue-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-slate-900 mb-3">
            Flexible Membership Plans
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Month-to-month memberships starting at $79. Unlimited classes, drop-in rates, and class packs available. Cancel anytime with 30 days notice. No enrollment fees.
          </p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>

      {/* Card 4 - Facilities */}
      <div className="group relative bg-white rounded-lg border border-slate-200 overflow-hidden transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
        <div className="p-8">
          <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-50 transition-colors duration-300">
            <svg className="w-6 h-6 text-slate-700 group-hover:text-emerald-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-slate-900 mb-3">
            Premium Equipment & Facilities
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            2,500 sq ft studio with Woodway treadmills, Concept2 rowers, Rogue strength equipment, and Manduka yoga gear. Locker rooms with showers, towel service, and filtered water stations.
          </p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>

      {/* Card 5 - Community */}
      <div className="group relative bg-white rounded-lg border border-slate-200 overflow-hidden transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
        <div className="p-8">
          <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-rose-50 transition-colors duration-300">
            <svg className="w-6 h-6 text-slate-700 group-hover:text-rose-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-slate-900 mb-3">
            Supportive Community
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Join 300+ active members in our judgment-free environment. Monthly social events, accountability partners, private Facebook group, and nutrition workshops included with membership.
          </p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-rose-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>

      {/* Card 6 - Results */}
      <div className="group relative bg-white rounded-lg border border-slate-200 overflow-hidden transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
        <div className="p-8">
          <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-50 transition-colors duration-300">
            <svg className="w-6 h-6 text-slate-700 group-hover:text-amber-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-slate-900 mb-3">
            Proven Member Results
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Members lose an average of 15-20 lbs in 90 days and gain measurable strength improvements. Complimentary InBody scans every 6 weeks to track body composition, muscle mass, and progress.
          </p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-amber-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>

    </div>

    {/* CTA Section */}
    <div className="mt-16 text-center bg-slate-50 rounded-2xl border border-slate-200 p-12">
      <h3 className="text-2xl font-medium text-slate-900 mb-4">
        Start Your Free 7-Day Trial
      </h3>
      <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
        Experience unlimited classes at Elevate Fitness Studio with no credit card required. Located at 2847 Market Street with free parking and easy public transit access.
      </p>
      <button className="inline-flex items-center px-8 py-3 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors duration-300 shadow-sm hover:shadow-md">
        Claim Your Free Trial
        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>
    </div>
  </div>
</section>
      
      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    {/* Header */}
    <div className="max-w-2xl mx-auto text-center mb-16">
      <h2 className="text-4xl font-light text-slate-900 mb-4">
        Client Success Stories
      </h2>
      <p className="text-lg text-slate-600">
        Real results from fitness professionals who've transformed their studio marketing
      </p>
    </div>

    {/* Carousel Container */}
    <div className="relative overflow-hidden">
      <div className="flex gap-6 animate-scroll">
        {/* Testimonial 1 */}
        <div className="min-w-[380px] bg-white rounded-xl p-8 shadow-sm border border-slate-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
          <div className="flex items-start gap-4 mb-6">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
              alt="Jessica Martinez"
              className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-100"
            />
            <div>
              <h3 className="font-medium text-slate-900">Jessica Martinez</h3>
              <p className="text-sm text-slate-500">Owner, CorePower Pilates Studio</p>
            </div>
          </div>
          <svg className="w-8 h-8 text-slate-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-slate-700 leading-relaxed mb-6">
            Their email campaign strategy helped us fill our reformer classes consistently. We went from 60% to 92% capacity within six weeks by targeting lapsed members with personalized re-engagement sequences. The automated booking reminders alone reduced no-shows by half.
          </p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>

        {/* Testimonial 2 */}
        <div className="min-w-[380px] bg-white rounded-xl p-8 shadow-sm border border-slate-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
          <div className="flex items-start gap-4 mb-6">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
              alt="Marcus Thompson"
              className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-100"
            />
            <div>
              <h3 className="font-medium text-slate-900">Marcus Thompson</h3>
              <p className="text-sm text-slate-500">Director, Momentum Training Collective</p>
            </div>
          </div>
          <svg className="w-8 h-8 text-slate-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-slate-700 leading-relaxed mb-6">
            The local SEO optimization made a tangible difference. We now rank first page for "HIIT classes downtown" and "personal training near me." Our organic website traffic increased 140% in three months, and we're converting 23% of those visitors into trial bookings through their landing page redesign.
          </p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>

        {/* Testimonial 3 */}
        <div className="min-w-[380px] bg-white rounded-xl p-8 shadow-sm border border-slate-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
          <div className="flex items-start gap-4 mb-6">
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
              alt="Rachel Kim"
              className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-100"
            />
            <div>
              <h3 className="font-medium text-slate-900">Rachel Kim</h3>
              <p className="text-sm text-slate-500">Founder, Zenith Yoga & Wellness</p>
            </div>
          </div>
          <svg className="w-8 h-8 text-slate-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-slate-700 leading-relaxed mb-6">
            Their Instagram content calendar and Reels strategy completely changed our social presence. We gained 2,400 local followers in four months, and our workshop signups from Instagram increased from 3 per month to 18. The branded hashtag campaign they created generated authentic user content we now repurpose weekly.
          </p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>

        {/* Duplicate cards for seamless loop effect */}
        <div className="min-w-[380px] bg-white rounded-xl p-8 shadow-sm border border-slate-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
          <div className="flex items-start gap-4 mb-6">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
              alt="Jessica Martinez"
              className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-100"
            />
            <div>
              <h3 className="font-medium text-slate-900">Jessica Martinez</h3>
              <p className="text-sm text-slate-500">Owner, CorePower Pilates Studio</p>
            </div>
          </div>
          <svg className="w-8 h-8 text-slate-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-slate-700 leading-relaxed mb-6">
            Their email campaign strategy helped us fill our reformer classes consistently. We went from 60% to 92% capacity within six weeks by targeting lapsed members with personalized re-engagement sequences. The automated booking reminders alone reduced no-shows by half.
          </p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>

        <div className="min-w-[380px] bg-white rounded-xl p-8 shadow-sm border border-slate-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
          <div className="flex items-start gap-4 mb-6">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
              alt="Marcus Thompson"
              className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-100"
            />
            <div>
              <h3 className="font-medium text-slate-900">Marcus Thompson</h3>
              <p className="text-sm text-slate-500">Director, Momentum Training Collective</p>
            </div>
          </div>
          <svg className="w-8 h-8 text-slate-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-slate-700 leading-relaxed mb-6">
            The local SEO optimization made a tangible difference. We now rank first page for "HIIT classes downtown" and "personal training near me." Our organic website traffic increased 140% in three months, and we're converting 23% of those visitors into trial bookings through their landing page redesign.
          </p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Trust Indicators */}
    <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-center">
      <div className="flex flex-col items-center">
        <p className="text-3xl font-light text-slate-900 mb-1">87%</p>
        <p className="text-sm text-slate-500">Average class fill rate increase</p>
      </div>
      <div className="h-12 w-px bg-slate-200"></div>
      <div className="flex flex-col items-center">
        <p className="text-3xl font-light text-slate-900 mb-1">450+</p>
        <p className="text-sm text-slate-500">Fitness studios served</p>
      </div>
      <div className="h-12 w-px bg-slate-200"></div>
      <div className="flex flex-col items-center">
        <p className="text-3xl font-light text-slate-900 mb-1">4.9/5</p>
        <p className="text-sm text-slate-500">Client satisfaction rating</p>
      </div>
    </div>
  </div>

  <style jsx>{`
    @keyframes scroll {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(calc(-380px * 3 - 1.5rem * 3));
      }
    }
    .animate-scroll {
      animation: scroll 30s linear infinite;
    }
    .animate-scroll:hover {
      animation-play-state: paused;
    }
  `}</style>
</section>
      
      {/* Pricing Section - Stripe Integration */}
      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    {/* Header */}
    <div className="text-center max-w-3xl mx-auto mb-16">
      <h2 className="text-4xl font-light text-slate-900 mb-4">
        Simple, Transparent Pricing
      </h2>
      <p className="text-lg text-slate-600 font-light">
        Choose the perfect plan to elevate your fitness journey at Elevate Fitness Studio
      </p>
    </div>

    {/* Two-Tier Comparison */}
    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
      
      {/* Essential Plan */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-10 transition-all duration-300 hover:shadow-md">
        <div className="mb-8">
          <h3 className="text-2xl font-medium text-slate-900 mb-2">Essential</h3>
          <p className="text-slate-600 text-sm font-light mb-6">Perfect for getting started</p>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-light text-slate-900">$49</span>
            <span className="text-slate-500 font-light">/month</span>
          </div>
        </div>

        <ul className="space-y-4 mb-10">
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-700 font-light">Unlimited gym access during off-peak hours</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-700 font-light">Access to cardio & strength equipment</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-700 font-light">Free fitness assessment</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-700 font-light">Mobile app with workout tracking</span>
          </li>
        </ul>

        <button
          onClick={() => window.location.href = 'https://buy.stripe.com/test_5kQ7sN0IX2Pqalc8WP0VO00'}
          className="w-full bg-slate-900 text-white py-3.5 rounded-lg font-light transition-all duration-300 hover:bg-slate-800 hover:shadow-md"
        >
          Get Started
        </button>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span className="font-light">Secure payment via Stripe</span>
        </div>
      </div>

      {/* Premium Plan */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700 shadow-md p-10 transition-all duration-300 hover:shadow-lg relative overflow-hidden">
        <div className="absolute top-6 right-6">
          <span className="bg-indigo-500 text-white text-xs font-light px-3 py-1 rounded-full">Most Popular</span>
        </div>

        <div className="mb-8">
          <h3 className="text-2xl font-medium text-white mb-2">Premium</h3>
          <p className="text-slate-300 text-sm font-light mb-6">For serious fitness enthusiasts</p>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-light text-white">$89</span>
            <span className="text-slate-300 font-light">/month</span>
          </div>
        </div>

        <ul className="space-y-4 mb-10">
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-100 font-light">24/7 unlimited gym access</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-100 font-light">All group fitness classes included</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-100 font-light">2 personal training sessions per month</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-100 font-light">Nutrition consultation & meal planning</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-100 font-light">Guest passes (2 per month)</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-slate-100 font-light">Priority booking for classes & trainers</span>
          </li>
        </ul>

        <button
          onClick={() => window.location.href = 'https://buy.stripe.com/test_5kQ7sN0IX2Pqalc8WP0VO00'}
          className="w-full bg-white text-slate-900 py-3.5 rounded-lg font-light transition-all duration-300 hover:bg-slate-50 hover:shadow-md"
        >
          Start Premium
        </button>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-300">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span className="font-light">Secure payment via Stripe</span>
        </div>
      </div>

    </div>

    {/* Trust Indicators */}
    <div className="mt-16 text-center">
      <p className="text-sm text-slate-500 font-light mb-4">Trusted by over 2,000 members</p>
      <div className="flex items-center justify-center gap-6 text-slate-400">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs font-light">No commitment</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs font-light">Cancel anytime</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs font-light">7-day free trial</span>
        </div>
      </div>
    </div>
  </div>
</section>
      
      {/* Contact Form - Supabase Integration */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
  <div className="max-w-md mx-auto px-6">
    {/* Header */}
    <div className="text-center mb-12">
      <h2 className="text-3xl font-light text-slate-900 mb-3">
        Join the Waitlist
      </h2>
      <p className="text-slate-600 text-sm">
        Be the first to experience Elevate Fitness Studio
      </p>
    </div>

    {/* Form */}
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        const submitButton = form.querySelector('button[type="submit"]') as HTMLButtonElement;
        const messageDiv = form.querySelector('[data-message]') as HTMLDivElement;
        
        // Get form data
        const formData = new FormData(form);
        const data = {
          name: formData.get('name') as string,
          email: formData.get('email') as string,
          phone: formData.get('phone') as string,
          fitnessGoal: formData.get('fitnessGoal') as string,
          businessName: 'Elevate Fitness Studio',
          industry: 'marketing',
          submittedAt: new Date().toISOString()
        };

        // Disable button
        submitButton.disabled = true;
        submitButton.textContent = 'Joining...';

        try {
          const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form-submissions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
          });

          if (!response.ok) throw new Error('Submission failed');

          // Success
          messageDiv.className = 'mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm text-center';
          messageDiv.textContent = '✓ Welcome to the waitlist! We\'ll be in touch soon.';
          form.reset();
          
        } catch (error) {
          // Error
          messageDiv.className = 'mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm text-center';
          messageDiv.textContent = 'Something went wrong. Please try again.';
        } finally {
          submitButton.disabled = false;
          submitButton.textContent = 'Join Waitlist';
        }
      }}
      className="space-y-5"
    >
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-300 focus:ring-1 focus:ring-slate-200 transition-all duration-200"
          placeholder="John Smith"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-300 focus:ring-1 focus:ring-slate-200 transition-all duration-200"
          placeholder="john@example.com"
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-300 focus:ring-1 focus:ring-slate-200 transition-all duration-200"
          placeholder="(555) 123-4567"
        />
      </div>

      {/* Fitness Goal - Industry Specific */}
      <div>
        <label htmlFor="fitnessGoal" className="block text-sm font-medium text-slate-700 mb-2">
          Primary Fitness Goal
        </label>
        <select
          id="fitnessGoal"
          name="fitnessGoal"
          required
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-slate-900 focus:outline-none focus:border-slate-300 focus:ring-1 focus:ring-slate-200 transition-all duration-200"
        >
          <option value="">Select your goal</option>
          <option value="weight-loss">Weight Loss</option>
          <option value="muscle-gain">Muscle Gain</option>
          <option value="endurance">Endurance Training</option>
          <option value="flexibility">Flexibility & Mobility</option>
          <option value="general-fitness">General Fitness</option>
          <option value="athletic-performance">Athletic Performance</option>
        </select>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full px-6 py-3.5 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 transition-all duration-200 shadow-sm hover:shadow"
      >
        Join Waitlist
      </button>

      {/* Message Container */}
      <div data-message className="hidden"></div>
    </form>

    {/* Footer Note */}
    <p className="text-center text-xs text-slate-500 mt-8">
      Limited spots available. No spam, ever.
    </p>
  </div>
</section>
      
      {/* Footer */}
      <footer className="bg-gradient-to-b from-white to-slate-50 border-t border-slate-200">
  {/* Main Footer Content */}
  <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
      
      {/* Brand Column */}
      <div className="lg:col-span-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-xl font-semibold text-slate-900">Elevate Fitness Studio</span>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6 max-w-sm">
          Transform your body and mind through expert-led training, personalized programs, and a supportive community dedicated to your wellness journey.
        </p>
        <div className="flex items-center gap-3">
          <a href="#" className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-600 hover:text-indigo-600 hover:border-indigo-200 hover:shadow-sm transition-all duration-300">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="#" className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-600 hover:text-indigo-600 hover:border-indigo-200 hover:shadow-sm transition-all duration-300">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a href="#" className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-600 hover:text-indigo-600 hover:border-indigo-200 hover:shadow-sm transition-all duration-300">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </a>
          <a href="#" className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-600 hover:text-indigo-600 hover:border-indigo-200 hover:shadow-sm transition-all duration-300">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Classes Column */}
      <div className="lg:col-span-2">
        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Classes</h3>
        <ul className="space-y-3">
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Strength Training</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">HIIT Workouts</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Yoga & Pilates</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Spin Classes</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Boxing & Kickboxing</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Personal Training</a>
          </li>
        </ul>
      </div>

      {/* Services Column */}
      <div className="lg:col-span-2">
        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Services</h3>
        <ul className="space-y-3">
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Membership Plans</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Nutrition Coaching</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Body Composition</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Wellness Programs</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Corporate Fitness</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Virtual Training</a>
          </li>
        </ul>
      </div>

      {/* Company Column */}
      <div className="lg:col-span-2">
        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Company</h3>
        <ul className="space-y-3">
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">About Us</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Our Trainers</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Success Stories</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Blog & Resources</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Careers</a>
          </li>
          <li>
            <a href="#" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">Contact</a>
          </li>
        </ul>
      </div>

      {/* Contact Column */}
      <div className="lg:col-span-2">
        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Get in Touch</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-2">
            <svg className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-slate-600 text-sm leading-relaxed">2847 Wellness Boulevard<br />Austin, TX 78704</span>
          </li>
          <li className="flex items-center gap-2">
            <svg className="w-5 h-5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <a href="tel:+15125559847" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">(512) 555-9847</a>
          </li>
          <li className="flex items-center gap-2">
            <svg className="w-5 h-5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <a href="mailto:hello@elevatefitness.com" className="text-slate-600 hover:text-indigo-600 transition-colors duration-300">hello@elevatefitness.com</a>
          </li>
          <li className="pt-2">
            <div className="text-sm text-slate-600">
              <span className="font-medium text-slate-700">Studio Hours:</span><br />
              Mon-Fri: 5:00 AM - 10:00 PM<br />
              Sat-Sun: 7:00 AM - 8:00 PM
            </div>
          </li>
        </ul>
      </div>

    </div>

    {/* Newsletter Section */}
    <div className="mt-16 pt-12 border-t border-slate-200">
      <div className="max-w-2xl">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">Stay Motivated</h3>
        <p className="text-slate-600 mb-4">Get weekly workout tips, nutrition advice, and exclusive class updates delivered to your inbox.</p>
        <form className="flex gap-3">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
          />
          <button 
            type="submit" 
            className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 hover:shadow-md transition-all duration-300"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="border-t border-slate-200 bg-slate-50">
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Elevate Fitness Studio. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors duration-300">Privacy Policy</a>
          <a href="#" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors duration-300">Terms of Service</a>
          <a href="#" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors duration-300">Waiver & Release</a>
          <a href="#" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors duration-300">Accessibility</a>
        </div>
      </div>
    </div>
  </div>
</footer>
    </main>
  )
}