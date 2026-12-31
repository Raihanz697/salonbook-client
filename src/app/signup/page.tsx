"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { signUp } from "@/lib/auth-client";
import { validatePassword, uploadToImgBB, fetchBackendJwt } from "@/lib/api";
import { GoogleButton, Divider } from "@/components/AuthForms";

export default function SignUpPage(){
  const router=useRouter();
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [phone,setPhone]=useState("");
  const [password,setPassword]=useState(""); const [imageUrl,setImageUrl]=useState(""); const [file,setFile]=useState<File|null>(null);
  const [busy,setBusy]=useState(false); const [uploading,setUploading]=useState(false);
  const pwError = validatePassword(password);
  async function submit(e:React.FormEvent){
    e.preventDefault();
    const err=validatePassword(password); if(err){ toast.error(err); return; }
    setBusy(true);
    try{
      let image: string = imageUrl.trim();
      if(file){ setUploading(true); try{ image = await uploadToImgBB(file); }catch(up:any){ toast.error(up.message); setUploading(false); setBusy(false); return; } setUploading(false); }
      const res:any = await signUp.email({email,password,name,image:image||undefined, phone:phone||undefined, role:"customer"} as any);
      if(res.error) throw new Error(res.error.message||"Sign up failed");
      await fetchBackendJwt(email);
      toast.success("Account created — welcome to SalonBook!");
      router.push("/dashboard/customer"); router.refresh();
    }catch(err:any){ toast.error(err.message||"Could not create account"); }
    finally{ setBusy(false); }
  }
  return <main className="mx-auto w-full max-w-md px-4 py-12">
    <div className="card bg-base-100 border border-base-300 shadow-sm"><div className="card-body">
      <h1 className="font-display text-3xl">Sign Up</h1><p className="text-sm opacity-80">Create your customer account in seconds.</p>
      <form onSubmit={submit} className="mt-4 space-y-4">
        <label className="block"><span className="label-text font-semibold">Full name</span><input required value={name} onChange={e=>setName(e.target.value)} className="input input-bordered w-full mt-1" placeholder="Ayesha Rahman"/></label>
        <label className="block"><span className="label-text font-semibold">Email</span><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="input input-bordered w-full mt-1" placeholder="you@example.com"/></label>
        <label className="block"><span className="label-text font-semibold">Phone</span><input value={phone} onChange={e=>setPhone(e.target.value)} className="input input-bordered w-full mt-1" placeholder="+880 …"/></label>
        <label className="block"><span className="label-text font-semibold">Password</span><input required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="input input-bordered w-full mt-1" placeholder="At least 6 characters"/>
        {password && pwError && <span className="text-error text-xs block mt-1">{pwError}</span>}
        {password && !pwError && <span className="text-success text-xs block mt-1">Strong enough ✓</span>}</label>
        <div className="rounded-box bg-base-200 p-4 space-y-3">
          <p className="font-semibold text-sm">Profile image <span className="font-normal opacity-60">(optional)</span></p>
          <input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)} className="file-input file-input-bordered file-input-sm w-full" aria-label="Upload profile image via ImgBB"/>
          <p className="text-xs opacity-60">Uploads via ImgBB when NEXT_PUBLIC_IMGBB_API_KEY is set, or:</p>
          <input value={imageUrl} onChange={e=>setImageUrl(e.target.value)} placeholder="Paste image URL" className="input input-bordered input-sm w-full"/>
          {file && !imageUrl && <p className="text-xs">Selected: {file.name}</p>}
        </div>
        <button disabled={busy} className="btn btn-primary w-full">{busy?<span className="loading loading-spinner loading-sm"/>:uploading?"Uploading image…":"Create Account"}</button>
      </form>
      <Divider/><GoogleButton label="Sign up with Google"/>
      <p className="mt-4 text-center text-sm">Already have an account? <Link href="/signin" className="link link-primary font-semibold">Sign in</Link></p>
    </div></div>
  </main>;
}
