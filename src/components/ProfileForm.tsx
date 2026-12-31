"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSession, authClient } from "@/lib/auth-client";
import { uploadToImgBB, fetchBackendJwt } from "@/lib/api";
export default function ProfileForm(){
  const {data:session}=useSession(); const user:any=session?.user;
  const [name,setName]=useState(""); const [phone,setPhone]=useState(""); const [imageUrl,setImageUrl]=useState(""); const [file,setFile]=useState<File|null>(null);
  const [busy,setBusy]=useState(false);
  useEffect(()=>{ if(user){ setName(user.name||""); setPhone(user.phone||""); setImageUrl(user.image||""); } },[user?.id]); // eslint-disable-line
  async function submit(e:React.FormEvent){
    e.preventDefault(); setBusy(true);
    try{
      let image=imageUrl.trim();
      if(file){ try{ image=await uploadToImgBB(file);}catch(err:any){ toast.error(err.message); setBusy(false); return; } }
      const res:any = await (authClient as any).updateUser({name, phone:phone||undefined, image:image||undefined});
      if(res?.error) throw new Error(res.error.message||"Update failed");
      if(user?.email) await fetchBackendJwt(user.email);
      toast.success("Profile updated"); 
    }catch(err:any){ toast.error(err.message||"Could not update profile"); }
    finally{ setBusy(false); }
  }
  return <section className="card bg-base-100 border border-base-300 shadow-sm max-w-2xl"><div className="card-body">
    <h1 className="font-display text-3xl">My Profile</h1>
    <div className="flex items-center gap-4 mt-2">{(file?URL.createObjectURL(file):imageUrl)?<img src={file?URL.createObjectURL(file):imageUrl} alt="" className="size-16 rounded-full object-cover"/>:<span className="size-16 rounded-full bg-primary text-primary-content grid place-items-center text-2xl font-bold">{name?.[0]||"U"}</span>}<div><p className="font-bold">{user?.name}</p><p className="text-sm opacity-70">{user?.email}</p><span className="badge badge-outline capitalize">{user?.role||"customer"}</span></div></div>
    <form onSubmit={submit} className="mt-5 space-y-4">
      <label className="block"><span className="label-text font-semibold">Name</span><input value={name} onChange={e=>setName(e.target.value)} required className="input input-bordered w-full mt-1"/></label>
      <label className="block"><span className="label-text font-semibold">Phone</span><input value={phone} onChange={e=>setPhone(e.target.value)} className="input input-bordered w-full mt-1" placeholder="+880 …"/></label>
      <label className="block"><span className="label-text font-semibold">Profile image URL</span><input value={imageUrl} onChange={e=>setImageUrl(e.target.value)} className="input input-bordered w-full mt-1" placeholder="https://…"/></label>
      <label className="block"><span className="label-text font-semibold">Or upload via ImgBB</span><input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)} className="file-input file-input-bordered w-full mt-1"/></label>
      <button disabled={busy} className="btn btn-primary">{busy?<span className="loading loading-spinner loading-sm"/>:"Save Changes"}</button>
    </form>
  </div></section>;
}
