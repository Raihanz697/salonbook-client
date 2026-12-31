"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAllAppointments, confirmAppointment, cancelAppointment } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { StatusBadge } from "@/components/DashboardShell";
import { TableSkeleton } from "@/components/Skeletons";
import { appointmentPrice, appointmentServiceName } from "@/lib/types";
import { formatDate } from "@/lib/format";
import type { Appointment } from "@/lib/types";
export default function ManageAppointments(){
  const {data:session}=useSession(); const email=(session?.user as any)?.email;
  const [list,setList]=useState<Appointment[]>([]); const [loading,setLoading]=useState(true); const [busy,setBusy]=useState("");
  async function load(){ setLoading(true); setList(await getAllAppointments(email)); setLoading(false); }
  useEffect(()=>{ load(); // eslint-disable-next-line
  },[email]);
  async function act(id:string, kind:"confirm"|"cancel"){ setBusy(id); try{ if(kind==="confirm"){await confirmAppointment(id,email); toast.success("Appointment confirmed");} else {await cancelAppointment(id,email); toast.success("Appointment cancelled");} load(); }catch(e:any){ toast.error(e.message||"Action failed"); } finally{ setBusy(""); } }
  return <><h1 className="font-display text-3xl">Manage Appointments</h1><p className="opacity-80 mt-1">Confirm pending bookings, or cancel when needed.</p>
  {loading?<div className="mt-6"><TableSkeleton/></div>:<div className="mt-6 overflow-x-auto rounded-box border border-base-300 bg-base-100"><table className="table">
    <thead><tr><th>Service</th><th>Customer</th><th>When</th><th>Amount</th><th>Status</th><th>Payment</th><th>Actions</th></tr></thead>
    <tbody>{list.map(a=><tr key={a._id}><td className="font-semibold">{appointmentServiceName(a)}</td><td>{a.customerName||""}<span className="block text-xs opacity-60">{a.customerEmail||a.userEmail||""}</span></td><td>{formatDate(a.date)}<span className="block text-xs opacity-60">{a.time}</span></td><td>${appointmentPrice(a)}</td><td><StatusBadge status={a.status}/></td><td><StatusBadge status={a.paymentStatus||a.payment||"unpaid"}/></td>
    <td><div className="flex gap-1">{a.status==="pending"&&<button disabled={busy===a._id} onClick={()=>act(a._id,"confirm")} className="btn btn-xs btn-success">{busy===a._id?<span className="loading loading-spinner loading-xs"/>:"Confirm"}</button>}{a.status!=="cancelled"&&<button disabled={busy===a._id} onClick={()=>act(a._id,"cancel")} className="btn btn-xs btn-error btn-outline">Cancel</button>}</div></td></tr>)}</tbody>
  </table>{!list.length&&<p className="p-8 text-center opacity-70">No appointments yet.</p>}</div>}
  </>;
}
