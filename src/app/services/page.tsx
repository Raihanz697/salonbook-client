"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getServices } from "@/lib/api";
import type { Service } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";
import ServiceCard from "@/components/ServiceCard";
import { ServiceCardSkeleton } from "@/components/Skeletons";

function BrowseInner(){
  const params = useSearchParams();
  const [search,setSearch]=useState(params.get("search")||"");
  const [category,setCategory]=useState(params.get("category")||"All");
  const [sort,setSort]=useState(params.get("sort")||"");
  const [services,setServices]=useState<Service[]>([]);
  const [loading,setLoading]=useState(true);
  const [isDemo,setIsDemo]=useState(false);
  useEffect(()=>{ setLoading(true); const t=setTimeout(()=>{ getServices({search,category,sort}).then(r=>{setServices(r.services);setIsDemo(r.isDemo);}).finally(()=>setLoading(false)); },300); return ()=>clearTimeout(t); },[search,category,sort]);
  return <main className="mx-auto w-full max-w-7xl px-6 py-10">
    <h1 className="font-display text-4xl">Browse Services</h1>
    <p className="mt-2 opacity-80">Search, filter by category, or sort by price.</p>
    {isDemo && <p className="alert alert-warning mt-4 text-sm">Showing preview services — connect the Express API to load live services.</p>}
    <div className="mt-6 grid gap-3 md:grid-cols-[1fr_220px_220px]">
      <label className="input input-bordered flex items-center gap-2 w-full bg-base-100"><span aria-hidden>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name…" className="grow" aria-label="Search by name"/></label>
      <select value={category} onChange={e=>setCategory(e.target.value)} className="select select-bordered w-full bg-base-100" aria-label="Category filter"><option>All</option>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select>
      <select value={sort} onChange={e=>setSort(e.target.value)} className="select select-bordered w-full bg-base-100" aria-label="Sort by price"><option value="">Sort: Featured</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option></select>
    </div>
    <div className="mt-3 flex flex-wrap gap-2">{["All",...CATEGORIES].map(c=><button key={c} onClick={()=>setCategory(c)} className={`btn btn-sm ${category===c?"btn-primary":"btn-outline"}`}>{c}</button>)}</div>
    <p className="mt-6 text-sm opacity-70" aria-live="polite">{loading?"Loading services…":`${services.length} service${services.length===1?"":"s"} found`}</p>
    <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {loading?Array.from({length:6}).map((_,i)=><ServiceCardSkeleton key={i}/>):services.map(s=><ServiceCard key={s._id} service={s}/>)}
    </div>
    {!loading && !services.length && <div className="mt-10 rounded-box bg-base-200 p-10 text-center"><h2 className="font-display text-2xl">No services match</h2><p className="mt-2 opacity-80">Try a different search or category.</p><button className="btn btn-primary mt-4" onClick={()=>{setSearch("");setCategory("All");setSort("");}}>Clear filters</button></div>}
  </main>;
}
export default function BrowseServices(){ return <Suspense fallback={<div className="p-10"><span className="loading loading-spinner loading-lg text-primary"/></div>}><BrowseInner/></Suspense>; }
