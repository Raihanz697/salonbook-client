"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { signIn, authClient } from "@/lib/auth-client";
import { fetchBackendJwt } from "@/lib/api";
import { GoogleButton, Divider } from "@/components/AuthForms";

function Form(){
  const router=useRouter(); const params=useSearchParams();
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(e:React.FormEvent){
    e.preventDefault(); setBusy(true);
    try{
      const res:any = await signIn.email({email,password});
      if(res.error) throw new Error(res.error.message||"Sign in failed");
      await fetchBackendJwt(email);
      const sess:any = await authClient.getSession();
      const user=sess?.data?.user;
      if(user?.isBlocked){ toast.error("Your account has been blocked."); return; }
      toast.success("Welcome back to SalonBook!");
      const cb=params.get("callbackUrl");
      const target = cb && !cb.includes("/dashboard/admin") ? cb : (user?.role==="admin"?"/dashboard/admin": cb||"/dashboard/customer");
      router.push(user?.role==="admin" ? "/dashboard/admin" : target); router.refresh();
    }catch(err:any){ toast.error(err.message||"Invalid email or password"); }
    finally{ setBusy(false); }
  }
  return <main className="mx-auto w-full max-w-md px-4 py-14">
    <div className="card bg-base-100 border border-base-300 shadow-sm"><div className="card-body">
      <h1 className="font-display text-3xl">Sign In</h1><p className="text-sm opacity-80">Welcome back — your next appointment awaits.</p>
      <form onSubmit={submit} className="mt-4 space-y-4">
        <label className="block"><span className="label-text font-semibold">Email</span><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="input input-bordered w-full mt-1" placeholder="you@example.com"/></label>
        <label className="block"><span className="label-text font-semibold">Password</span><input required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="input input-bordered w-full mt-1" placeholder="Your password"/></label>
        <button disabled={busy} className="btn btn-primary w-full">{busy?<span className="loading loading-spinner loading-sm"/>:"Sign In"}</button>
      </form>
      <Divider/><GoogleButton label="Sign in with Google"/>
      <p className="mt-4 text-center text-sm">New to SalonBook? <Link href="/signup" className="link link-primary font-semibold">Create an account</Link></p>
    </div></div>
  </main>;
}
export default function SignInPage(){ return <Suspense fallback={<div className="p-10 flex justify-center"><span className="loading loading-spinner loading-lg text-primary"/></div>}><Form/></Suspense>; }
