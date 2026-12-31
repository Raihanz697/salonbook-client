"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import { getService, createAppointment } from "@/lib/api";
import type { Service } from "@/lib/types";
import { TIME_SLOTS } from "@/lib/types";
import { useSession } from "@/lib/auth-client";
import RoleGuard from "@/components/RoleGuard";
import { PageSkeleton } from "@/components/Skeletons";

function DetailsInner(){
  const params = useParams(); const id = String(params.id||"");
  const router = useRouter();
  const {data:session} = useSession(); const user:any = session?.user;
  const [service,setService]=useState<Service|null>(null);
  const [loading,setLoading]=useState(true);
  const [notFound,setNotFound]=useState(false);
  const [date,setDate]=useState("");
  const [time,setTime]=useState<string>(TIME_SLOTS[0]);
  const [message,setMessage]=useState("");
  const [submitting,setSubmitting]=useState(false);

  async function load(){
    setLoading(true);
    const looksValid = /^[a-zA-Z0-9_-]+$/.test(id) && id.length>=3;
    if(!looksValid){ setNotFound(true); setLoading(false); return; }
    const s = await getService(id, user?.email);
    if(!s){ setNotFound(true); } else setService(s);
    setLoading(false);
  }
  useEffect(()=>{ load(); // eslint-disable-next-line react-hooks/exhaustive-deps
  },[id]);

  async function book(e:React.FormEvent){
    e.preventDefault();
    if(!service) return;
    if(user?.role==="admin"){ toast.error("Admins cannot book appointments."); return; }
    if(!date){ toast.error("Please choose a date."); return; }
    if(date < new Date().toISOString().slice(0,10)){ toast.error("Please choose a future date."); return; }
    setSubmitting(true);
    try{
      await createAppointment({serviceId:service._id, serviceName:service.name, price:service.price, date, time, message, status:"pending", paymentStatus:"unpaid", customerEmail:user?.email, customerName:user?.name}, user?.email);
      toast.success("Appointment booked! We'll confirm it shortly.");
      router.push("/dashboard/customer/appointments");
    }catch(err:any){ toast.error(err.message||"Booking failed. Please try again."); }
    finally{ setSubmitting(false); }
  }
  if(loading) return <PageSkeleton/>;
  if(notFound || !service) return <main className="mx-auto max-w-2xl px-6 py-20 text-center"><h1 className="font-display text-4xl">Service not found</h1><p className="mt-3 opacity-80">This service does not exist or may have been removed.</p><Link href="/services" className="btn btn-primary mt-6">Browse services</Link></main>;
  const isAdmin = user?.role==="admin";
  return <main className="mx-auto w-full max-w-7xl px-6 py-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
    <div>
      <figure className="relative h-80 overflow-hidden rounded-box"><Image src={service.image} alt={service.name} fill sizes="(max-width:1024px) 100vw, 55vw" className="object-cover"/></figure>
      <span className="badge badge-secondary mt-5">{service.category}</span>
      <h1 className="font-display text-4xl mt-2">{service.name}</h1>
      <p className="mt-3 leading-relaxed opacity-90">{service.description}</p>
      <dl className="mt-6 grid grid-cols-3 gap-4">
        <div className="rounded-box bg-base-200 p-4"><dt className="text-xs uppercase opacity-70">Price</dt><dd className="text-2xl font-bold text-primary">${service.price}</dd></div>
        <div className="rounded-box bg-base-200 p-4"><dt className="text-xs uppercase opacity-70">Duration</dt><dd className="text-2xl font-bold">{service.duration} min</dd></div>
        <div className="rounded-box bg-base-200 p-4"><dt className="text-xs uppercase opacity-70">Rating</dt><dd className="text-2xl font-bold">{service.rating?`★ ${service.rating}`:"—"}</dd></div>
      </dl>
    </div>
    <section className="card bg-base-100 border border-base-300 shadow-sm h-fit" aria-labelledby="book">
      <div className="card-body">
        <h2 id="book" className="card-title font-display text-2xl">Book this appointment</h2>
        {isAdmin ? <p className="alert alert-warning mt-2">You are signed in as an admin. Only customers can book appointments — admin accounts manage services and appointments instead.</p> : (
        <form onSubmit={book} className="mt-4 space-y-4">
          <label className="block"><span className="label-text font-semibold">Date</span><input type="date" required value={date} onChange={e=>setDate(e.target.value)} min={new Date().toISOString().slice(0,10)} className="input input-bordered w-full mt-1"/></label>
          <label className="block"><span className="label-text font-semibold">Time slot</span><select value={time} onChange={e=>setTime(e.target.value)} className="select select-bordered w-full mt-1">{TIME_SLOTS.map(t=><option key={t}>{t}</option>)}</select></label>
          <label className="block"><span className="label-text font-semibold">Message <span className="font-normal opacity-60">(optional)</span></span><textarea value={message} onChange={e=>setMessage(e.target.value)} rows={3} placeholder="Anything your stylist should know…" className="textarea textarea-bordered w-full mt-1"/></label>
          <button disabled={submitting} className="btn btn-primary w-full">{submitting?<span className="loading loading-spinner loading-sm"/>:"Book Appointment"}</button>
          <p className="text-xs opacity-70">You pay online after the salon confirms your appointment.</p>
        </form>)}
      </div>
    </section>
  </main>;
}
export default function ServiceDetails(){ return <RoleGuard><DetailsInner/></RoleGuard>; }
