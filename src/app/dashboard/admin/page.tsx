"use client";
import { useEffect, useState } from "react";
import { getAllAppointments, getServices, getUsers, getTransactions, getAdminStats } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { StatCard } from "@/components/DashboardShell";
import { TableSkeleton } from "@/components/Skeletons";
import { appointmentPrice } from "@/lib/types";
export default function AdminOverview(){
  const {data:session}=useSession(); const email=(session?.user as any)?.email;
  const [data,setData]=useState<any>(null); const [loading,setLoading]=useState(true);
  useEffect(()=>{ if(!email) return; (async()=>{
    const [appts, svcs, users, txns, stats] = await Promise.all([getAllAppointments(email), getServices({email}), getUsers(email), getTransactions(email), getAdminStats(email)]);
    const txnRevenue = txns.reduce((s,t)=>s+(t.amount||t.price||0),0);
    const paidRevenue = appts.filter(a=>a.paymentStatus==="paid").reduce((s,a)=>s+appointmentPrice(a),0);
    const revenue = stats?.revenue ?? (txnRevenue || paidRevenue);
    setData({ services: stats?.totalServices ?? svcs.services.length, appointments: stats?.totalAppointments ?? appts.length, pending: stats?.pendingAppointments ?? appts.filter(a=>a.status==="pending").length, confirmed: stats?.confirmedAppointments ?? appts.filter(a=>a.status==="confirmed").length, users: stats?.totalUsers ?? users.length, revenue });
    setLoading(false);
  })(); },[email]);
  if(loading) return <><h1 className="font-display text-3xl">Admin Overview</h1><div className="mt-6"><TableSkeleton/></div></>;
  return <><h1 className="font-display text-3xl">Admin Overview</h1><p className="opacity-80 mt-1">The salon at a glance.</p>
  <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    <StatCard label="Total Services" value={data.services}/><StatCard label="Total Appointments" value={data.appointments}/><StatCard label="Pending Appointments" value={data.pending} sub="Awaiting confirmation"/>
    <StatCard label="Confirmed Appointments" value={data.confirmed}/><StatCard label="Total Users" value={data.users}/><StatCard label="Revenue" value={`$${data.revenue}`}/>
  </div></>;
}
