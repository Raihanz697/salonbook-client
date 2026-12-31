"use client";
import { useEffect, useState } from "react";
import { getTransactions } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { TableSkeleton } from "@/components/Skeletons";
import type { Transaction } from "@/lib/types";
export default function Transactions(){
  const {data:session}=useSession(); const email=(session?.user as any)?.email;
  const [list,setList]=useState<Transaction[]>([]); const [loading,setLoading]=useState(true);
  useEffect(()=>{ if(!email) return; getTransactions(email).then(setList).finally(()=>setLoading(false)); },[email]);
  const total=list.reduce((s,t)=>s+(t.amount||t.price||0),0);
  return <><h1 className="font-display text-3xl">Transactions</h1><p className="opacity-80 mt-1">Completed Stripe payments (read-only).</p>
  {loading?<div className="mt-6"><TableSkeleton/></div>:<><p className="mt-4 text-sm">Total collected: <strong className="text-primary text-lg">${total}</strong> · {list.length} transaction(s)</p>
  <div className="mt-4 overflow-x-auto rounded-box border border-base-300 bg-base-100"><table className="table"><thead><tr><th>Transaction ID</th><th>Customer</th><th>Service</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
  <tbody>{list.map(t=><tr key={t._id}><td className="font-mono text-xs">{t.transactionId||t.stripeSessionId||t._id}</td><td>{t.customerEmail||t.email||"—"}</td><td>{t.serviceName||"—"}</td><td>${t.amount||t.price||0}</td><td><span className="badge badge-success capitalize">{t.status||"paid"}</span></td><td>{t.date||t.createdAt?.slice(0,10)||"—"}</td></tr>)}</tbody></table>
  {!list.length&&<p className="p-8 text-center opacity-70">No transactions yet.</p>}</div></>}
  </>;
}
