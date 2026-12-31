"use client";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { getServices, createService, updateService, deleteService, uploadToImgBB } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { CATEGORIES } from "@/lib/types";
import type { Service } from "@/lib/types";
import { TableSkeleton } from "@/components/Skeletons";

type FormState={name:string;category:string;price:string;duration:string;description:string;image:string;isActive:boolean};
const empty:FormState={name:"",category:CATEGORIES[0],price:"",duration:"60",description:"",image:"",isActive:true};
export default function ManageServices(){
  const {data:session}=useSession(); const email=(session?.user as any)?.email;
  const [list,setList]=useState<Service[]>([]); const [loading,setLoading]=useState(true);
  const [form,setForm]=useState<FormState>(empty); const [editing,setEditing]=useState<Service|null>(null); const [file,setFile]=useState<File|null>(null);
  const [busy,setBusy]=useState(false); const [deleting,setDeleting]=useState<Service|null>(null);
  const dialogRef=useRef<HTMLDialogElement>(null); const delRef=useRef<HTMLDialogElement>(null);
  async function load(){ setLoading(true); const r=await getServices({email}); setList(r.services); setLoading(false); if(r.isDemo) toast("Preview data — API not connected, changes may not persist.",{icon:"ℹ"}); }
  useEffect(()=>{ load(); // eslint-disable-next-line
  },[email]);
  function openAdd(){ setEditing(null); setForm(empty); setFile(null); dialogRef.current?.showModal(); }
  function openEdit(s:Service){ setEditing(s); setForm({name:s.name,category:s.category,price:String(s.price),duration:String(s.duration),description:s.description,image:s.image,isActive:s.isActive!==false}); setFile(null); dialogRef.current?.showModal(); }
  async function submit(e:React.FormEvent){
    e.preventDefault(); setBusy(true);
    try{
      let image=form.image;
      if(file){ try{ image=await uploadToImgBB(file);}catch(err:any){ toast.error(err.message+" (Admin service images use ImgBB file upload only)"); setBusy(false); return; } }
      if(!image){ toast.error("Please upload an image file (ImgBB) for this service."); setBusy(false); return; }
      const body={name:form.name,category:form.category,price:Number(form.price),duration:Number(form.duration),description:form.description,image,isActive:form.isActive};
      if(editing){ await updateService(editing._id,body,email); toast.success("Service updated"); } else { await createService(body,email); toast.success("Service added"); }
      dialogRef.current?.close(); load();
    }catch(err:any){ toast.error(err.message||"Save failed"); } finally{ setBusy(false); }
  }
  async function toggle(s:Service){ try{ await updateService(s._id,{...s,isActive:s.isActive===false},email); toast.success(s.isActive===false?"Service activated":"Service deactivated"); load(); }catch(e:any){ toast.error(e.message||"Toggle failed"); } }
  async function doDelete(){ if(!deleting) return; try{ await deleteService(deleting._id,email); toast.success("Service deleted"); delRef.current?.close(); load(); }catch(e:any){ toast.error(e.message||"Delete failed"); } }
  const set=(k:keyof FormState)=> (e:any)=>setForm(f=>({...f,[k]:e.target.type==="checkbox"?e.target.checked:e.target.value}));
  return <>
    <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="font-display text-3xl">Manage Services</h1><p className="opacity-80 mt-1">Add, edit, activate or remove salon services.</p></div><button onClick={openAdd} className="btn btn-primary">+ Add Service</button></div>
    {loading?<div className="mt-6"><TableSkeleton/></div>:<div className="mt-6 overflow-x-auto rounded-box border border-base-300 bg-base-100"><table className="table">
      <thead><tr><th>Service</th><th>Category</th><th>Price</th><th>Duration</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>{list.map(s=><tr key={s._id}><td><div className="flex items-center gap-3">{s.image&&<img src={s.image} alt="" className="size-11 rounded-lg object-cover"/>}<span className="font-semibold">{s.name}</span></div></td><td>{s.category}</td><td>${s.price}</td><td>{s.duration} min</td>
      <td><span className={`badge ${s.isActive===false?"badge-error":"badge-success"}`}>{s.isActive===false?"Inactive":"Active"}</span></td>
      <td><div className="flex flex-wrap gap-1"><button onClick={()=>openEdit(s)} className="btn btn-xs btn-outline">Edit</button><button onClick={()=>toggle(s)} className="btn btn-xs">{s.isActive===false?"Activate":"Deactivate"}</button><button onClick={()=>{setDeleting(s); delRef.current?.showModal();}} className="btn btn-xs btn-error btn-outline">Delete</button></div></td></tr>)}</tbody>
    </table>{!list.length&&<p className="p-8 text-center opacity-70">No services yet.</p>}</div>}

    <dialog ref={dialogRef} className="modal"><div className="modal-box max-w-lg"><h3 className="font-display text-2xl">{editing?"Edit Service":"Add Service"}</h3>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <input required value={form.name} onChange={set("name")} placeholder="Service name" className="input input-bordered w-full"/>
        <div className="grid grid-cols-2 gap-3"><select value={form.category} onChange={set("category")} className="select select-bordered w-full">{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select><input required type="number" min="1" value={form.price} onChange={set("price")} placeholder="Price ($)" className="input input-bordered w-full"/></div>
        <input required type="number" min="5" value={form.duration} onChange={set("duration")} placeholder="Duration (minutes)" className="input input-bordered w-full"/>
        <textarea required value={form.description} onChange={set("description")} rows={3} placeholder="Description" className="textarea textarea-bordered w-full"/>
        <label className="block"><span className="label-text font-semibold">Service image (ImgBB upload)</span><input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)} className="file-input file-input-bordered w-full mt-1"/></label>
        {file?<p className="text-xs">Selected: {file.name}</p>:form.image?<img src={form.image} alt="" className="h-24 w-full object-cover rounded-box"/>:null}
        <label className="label cursor-pointer justify-start gap-3"><input type="checkbox" checked={form.isActive} onChange={set("isActive")} className="checkbox checkbox-primary"/>Active</label>
        <div className="modal-action"><button type="button" className="btn btn-ghost" onClick={()=>dialogRef.current?.close()}>Cancel</button><button disabled={busy} className="btn btn-primary">{busy?<span className="loading loading-spinner loading-sm"/>:editing?"Save Changes":"Add Service"}</button></div>
      </form></div><form method="dialog" className="modal-backdrop"><button>close</button></form></dialog>

    <dialog ref={delRef} className="modal"><div className="modal-box"><h3 className="font-display text-xl">Delete “{deleting?.name}”?</h3><p className="py-3 text-sm opacity-80">This removes the service permanently. This cannot be undone.</p><div className="modal-action"><button className="btn btn-ghost" onClick={()=>delRef.current?.close()}>Keep</button><button className="btn btn-error" onClick={doDelete}>Delete</button></div></div></dialog>
  </>;
}
