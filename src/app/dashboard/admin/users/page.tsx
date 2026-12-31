"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getUsers, setUserBlocked } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { TableSkeleton } from "@/components/Skeletons";
import type { SalonUser } from "@/lib/types";
export default function ManageUsers(){
  const {data:session}=useSession(); const email=(session?.user as any)?.email;
  const [list,setList]=useState<SalonUser[]>([]); const [loading,setLoading]=useState(true); const [busy,setBusy]=useState("");
  async function load(){ setLoading(true); setList(await getUsers(email)); setLoading(false); }
  useEffect(()=>{ load(); // eslint-disable-next-line
  },[email]);
  async function toggle(u:SalonUser){ const id=u._id||u.id; setBusy(id); try{ await setUserBlocked(id,!u.isBlocked,email); toast.success(u.isBlocked?"User unblocked":"User blocked"); load(); }catch(e:any){ toast.error(e.message||"Action failed"); } finally{ setBusy(""); } }
  return <><h1 className="font-display text-3xl">Manage Users</h1><p className="opacity-80 mt-1">Block or unblock customer accounts.</p>
  {loading?<div className="mt-6"><TableSkeleton/></div>:<div className="mt-6 overflow-x-auto rounded-box border border-base-300 bg-base-100"><table className="table">
    <thead><tr><th>User</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
    <tbody>{list.map(u=>{const id=u._id||u.id; return <tr key={id}><td><div className="flex items-center gap-2">{u.image?<img src={u.image} alt="" className="size-9 rounded-full object-cover"/>:<span className="size-9 rounded-full bg-primary text-primary-content grid place-items-center font-bold">{u.name?.[0]||"U"}</span>}<span className="font-semibold">{u.name}</span></div></td><td>{u.email}</td><td>{u.phone||"—"}</td><td><span className="badge badge-outline capitalize">{u.role||"customer"}</span></td><td><span className={`badge ${u.isBlocked?"badge-error":"badge-success"}`}>{u.isBlocked?"Blocked":"Active"}</span></td><td>{u.role!=="admin"&&<button disabled={busy===id} onClick={()=>toggle(u)} className={`btn btn-xs ${u.isBlocked?"btn-success":"btn-error btn-outline"}`}>{busy===id?<span className="loading loading-spinner loading-xs"/>:u.isBlocked?"Unblock":"Block"}</button>}</td></tr>;})}</tbody>
  </table>{!list.length&&<p className="p-8 text-center opacity-70">No users returned by the API yet.</p>}</div>}
  </>;
}
