"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getMyAppointments } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { StatCard, StatusBadge } from "@/components/DashboardShell";
import { appointmentPrice, appointmentServiceName } from "@/lib/types";
import { formatDate } from "@/lib/format";
import type { Appointment } from "@/lib/types";
import { TableSkeleton } from "@/components/Skeletons";
export default function CustomerOverview(){
  const {data:session}=useSession(); const email=(session?.user as any)?.email;
  const [list,setList]=useState<Appointment[]>([]); const [loading,setLoading]=useState(true);
  useEffect(()=>{ if(!email) return; getMyAppointments(email).then(setList).finally(()=>setLoading(false)); },[email]);
  const total=list.length, upcoming=list.filter(a=>a.status==="pending"||a.status==="confirmed").length, paid=list.filter(a=>a.paymentStatus==="paid"||a.payment==="paid").length, spent=list.filter(a=>a.paymentStatus==="paid").reduce((s,a)=>s+appointmentPrice(a),0);
  return <>
    <h1 className="font-display text-3xl">Customer Overview</h1><p className="opacity-80 mt-1">Here is your SalonBook activity at a glance.</p>
    {loading?<div className="mt-6"><TableSkeleton/></div>:<>
    <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Total appointments" value={total}/><StatCard label="Upcoming" value={upcoming}/><StatCard label="Paid appointments" value={paid}/><StatCard label="Total spent" value={`$${spent}`}/></div>
    <section className="mt-8 card bg-base-100 border border-base-300 shadow-sm"><div className="card-body">
      <div className="flex items-center justify-between"><h2 className="font-display text-xl">Recent appointments</h2><Link href="/dashboard/customer/appointments" className="btn btn-sm btn-outline btn-primary">View all</Link></div>
      {list.length? <ul className="mt-4 divide-y divide-base-300">{list.slice(0,5).map(a=><li key={a._id} className="py-3 flex flex-wrap items-center gap-3 justify-between"><span><strong>{appointmentServiceName(a)}</strong><span className="block text-sm opacity-70">{formatDate(a.date)} · {a.time}</span></span><span className="flex gap-2"><StatusBadge status={a.status}/><StatusBadge status={a.paymentStatus||a.payment||"unpaid"}/></span></li>)}</ul> : <p className="mt-4 opacity-70">No appointments yet. <Link href="/services" className="link link-primary">Book your first service</Link>.</p>}
    </div></section></>}
  </>;
}
