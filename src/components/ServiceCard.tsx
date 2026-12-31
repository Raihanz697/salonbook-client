"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Service } from "@/lib/types";
import { serviceId } from "@/lib/types";
import { formatMoney } from "@/lib/format";
const FALLBACK = "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80";
export default function ServiceCard({service}:{service:Service}){
  const [src,setSrc]=useState(service.image||FALLBACK);
  return <article className="card bg-base-100 shadow-sm hover:shadow-xl transition-shadow border border-base-300 overflow-hidden">
    <figure className="relative h-48"><Image src={src} alt={service.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" onError={()=>setSrc(FALLBACK)}/>
      <span className="badge badge-secondary absolute left-3 top-3 shadow">{service.category}</span>
      {typeof service.rating==="number" && <span className="badge bg-base-100 absolute right-3 top-3">★ {service.rating.toFixed(1)}</span>}
    </figure>
    <div className="card-body">
      <h3 className="card-title font-display text-xl">{service.name}</h3>
      <p className="text-sm opacity-80 line-clamp-2">{service.description}</p>
      <div className="flex items-center justify-between mt-1"><span className="text-2xl font-bold text-primary">{formatMoney(service.price)}</span><span className="badge badge-outline">{service.duration} min</span></div>
      <div className="card-actions mt-3"><Link href={`/services/${serviceId(service)}`} className="btn btn-primary w-full">View Details</Link></div>
    </div>
  </article>;
}
