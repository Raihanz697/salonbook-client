"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getServices } from "@/lib/api";
import type { Service } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";
import ServiceCard from "@/components/ServiceCard";
import { ServiceCardSkeleton } from "@/components/Skeletons";

export default function Home(){
  const [services,setServices]=useState<Service[]>([]);
  const [loading,setLoading]=useState(true);
  const [isDemo,setIsDemo]=useState(false);
  useEffect(()=>{ getServices().then(r=>{setServices(r.services.filter(s=>s.isActive!==false).slice(0,6)); setIsDemo(r.isDemo);}).finally(()=>setLoading(false)); },[]);
  return <>
    <section className="relative overflow-hidden bg-neutral text-neutral-content">
      <Image src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=80" alt="Salon interior with stylist at work" fill priority sizes="100vw" className="object-cover opacity-50"/>
      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <p className="badge badge-secondary mb-5">Hair · Skin · Nails · Bridal</p>
        <h1 className="font-display text-4xl leading-[1.05] sm:text-6xl max-w-2xl">Your chair is waiting. <span className="text-secondary">Book it in a minute.</span></h1>
        <p className="mt-5 max-w-xl text-lg opacity-90">SalonBook connects you with trusted stylists and therapists. Pick a service, choose a time, and check in without the phone queue.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/services" className="btn btn-secondary btn-lg">Explore Salon Services</Link>
          <Link href="#categories" className="btn btn-outline btn-lg text-neutral-content border-white/50">Browse categories</Link>
        </div>
        <dl className="mt-12 flex flex-wrap gap-8 text-sm"><div><dt className="opacity-70">Services</dt><dd className="font-display text-2xl">120+</dd></div><div><dt className="opacity-70">Stylists</dt><dd className="font-display text-2xl">35</dd></div><div><dt className="opacity-70">Happy clients</dt><dd className="font-display text-2xl">12k</dd></div></dl>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-6 py-16 w-full" aria-labelledby="featured">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><h2 id="featured" className="font-display text-3xl sm:text-4xl">Featured Salon Services</h2><p className="mt-2 opacity-80">Most-booked treatments this week.</p></div><Link href="/services" className="btn btn-outline btn-primary">View all services</Link></div>
      {isDemo && <p className="alert alert-warning mt-4 text-sm">Showing preview services — connect the Express API (NEXT_PUBLIC_API_URL) to load live services.</p>}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? Array.from({length:6}).map((_,i)=><ServiceCardSkeleton key={i}/>) : services.map(s=><ServiceCard key={s._id} service={s}/>)}
      </div>
      {!loading && !services.length && <p className="mt-8 text-center opacity-70">No active services yet. Check back soon.</p>}
    </section>

    <section id="categories" className="bg-base-200 py-16"><div className="mx-auto max-w-7xl px-6">
      <h2 className="font-display text-3xl sm:text-4xl">Salon Service Categories</h2><p className="mt-2 opacity-80">Tap a category to filter the full catalogue.</p>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {CATEGORIES.map((c,i)=><Link key={c} href={`/services?category=${encodeURIComponent(c)}`} className={`rounded-box p-6 text-left shadow-sm hover:shadow-lg transition ${i%4===0?"bg-primary text-primary-content":i%4===1?"bg-base-100":i%4===2?"bg-neutral text-neutral-content":"bg-secondary text-secondary-content"}`}><span className="font-display text-xl font-semibold">{c}</span><span className="block mt-1 text-sm opacity-80">Explore {c.toLowerCase()}</span></Link>)}
      </div>
    </div></section>

    <section className="mx-auto max-w-7xl px-6 py-16 w-full">
      <h2 className="font-display text-3xl sm:text-4xl">Why Choose SalonBook</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {[["No phone queues","Real-time availability and instant booking confirmation — your time stays yours."],["Trusted stylists","Every professional is reviewed by real clients after each appointment."],["Pay online, securely","Confirm your appointment, then pay by card through Stripe with a clear receipt."]].map(([t,d])=><div key={t} className="rounded-box bg-base-100 border border-base-300 p-6"><h3 className="font-display text-xl">{t}</h3><p className="mt-2 text-sm opacity-80 leading-relaxed">{d}</p></div>)}
      </div>
      <h3 className="font-display text-2xl mt-12">What clients say</h3>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {[["Nusrat J.","Balayage Colour Refresh","Booked at lunch, seated by evening. The colour is exactly the reference photo I brought."],["Tanvir R.","Hot Towel Shave & Beard Trim","The hot towel ritual alone is worth it. Same chair, same stylist, every month — now I never wait."],["Mahia S.","Bridal Hair & Makeup Trial","The trial calmed all my nerves. On the day, everything ran on time and looked flawless."]].map(([n,s,q])=><figure key={n} className="rounded-box bg-base-200 p-6"><blockquote className="leading-relaxed">“{q}”</blockquote><figcaption className="mt-4 text-sm"><strong>{n}</strong><span className="block opacity-70">{s}</span></figcaption></figure>)}
      </div>
    </section>
  </>;
}
