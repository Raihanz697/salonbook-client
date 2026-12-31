"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { getMyAppointments, cancelAppointment, payAppointment } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { StatusBadge } from "@/components/DashboardShell";
import { TableSkeleton } from "@/components/Skeletons";
import { appointmentPrice, appointmentServiceName } from "@/lib/types";
import { formatDate } from "@/lib/format";
import type { Appointment } from "@/lib/types";
export default function MyAppointments(){
  const {data:session}=useSession(); const email=(session?.user as any)?.email;
  const [list,setList]=useState<Appointment[]>([]); const [loading,setLoading]=useState(true); const [busyId,setBusyId]=useState("");
  async function load(){ if(!email) return; setLoading(true); setList(await getMyAppointments(email)); setLoading(false); }
  useEffect(()=>{ load(); // eslint-disable-next-line
  },[email]);
  async function cancel(id:string){ setBusyId(id); try{ await cancelAppointment(id,email); toast.success("Appointment cancelled"); load(); }catch(e:any){ toast.error(e.message||"Could not cancel"); } finally{ setBusyId(""); } }
  async function pay(id:string){ setBusyId(id); try{ const url=await payAppointment(id,email); toast.success("Redirecting to secure Stripe checkout…"); window.location.href=url; }catch(e:any){ toast.error(e.message||"Could not start payment"); setBusyId(""); } }
  return <>
    <h1 className="font-display text-3xl">My Appointments</h1><p className="opacity-80 mt-1">Cancel pending bookings, or pay once confirmed.</p>
    {loading?<div className="mt-6"><TableSkeleton/></div>: !list.length ? <div className="mt-8 rounded-box bg-base-200 p-10 text-center"><h2 className="font-display text-2xl">No appointments yet</h2><Link href="/services" className="btn btn-primary mt-4">Browse services</Link></div> :
    <div className="mt-6 space-y-4">{list.map(a=>{ const paid=a.paymentStatus==="paid"||a.payment==="paid"; return <article key={a._id} className="card bg-base-100 border border-base-300 shadow-sm"><div className="card-body sm:flex-row sm:items-center sm:justify-between gap-4">
      <div><h2 className="font-display text-xl">{appointmentServiceName(a)}</h2><p className="text-sm opacity-75 mt-1">{formatDate(a.date)} · {a.time} · ${appointmentPrice(a)}{a.message?` · “${a.message}”`:""}</p>
      <div className="flex gap-2 mt-3"><StatusBadge status={a.status}/><StatusBadge status={paid?"paid":(a.paymentStatus||a.payment||"unpaid")}/>{a.transactionId&&<span className="badge badge-outline">Txn {a.transactionId}</span>}</div></div>
      <div className="flex gap-2 shrink-0">
        {a.status==="pending" && <button disabled={busyId===a._id} onClick={()=>cancel(a._id)} className="btn btn-outline btn-error">{busyId===a._id?<span className="loading loading-spinner loading-sm"/>:"Cancel"}</button>}
        {a.status==="confirmed" && !paid && <button disabled={busyId===a._id} onClick={()=>pay(a._id)} className="btn btn-primary">{busyId===a._id?<span className="loading loading-spinner loading-sm"/>:`Pay Now · $${appointmentPrice(a)}`}</button>}
        {paid && <span className="badge badge-success badge-lg">Paid ✓</span>}
      </div>
    </div></article>; })}</div>}
  </>;
}
