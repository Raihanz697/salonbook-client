"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import RoleGuard from "./RoleGuard";
import { useCurrentUser } from "./RoleGuard";
const CUSTOMER = [
  {href:"/dashboard/customer", label:"Overview", icon:"⌂"},
  {href:"/dashboard/customer/appointments", label:"My Appointments", icon:"▣"},
  {href:"/dashboard/customer/profile", label:"My Profile", icon:"◉"},
];
const ADMIN = [
  {href:"/dashboard/admin", label:"Overview", icon:"⌂"},
  {href:"/dashboard/admin/services", label:"Manage Services", icon:"✂"},
  {href:"/dashboard/admin/appointments", label:"Manage Appointments", icon:"▣"},
  {href:"/dashboard/admin/users", label:"Manage Users", icon:"◎"},
  {href:"/dashboard/admin/transactions", label:"Transactions", icon:"$"},
  {href:"/dashboard/admin/profile", label:"My Profile", icon:"◉"},
];
export default function DashboardShell({role,children}:{role:"customer"|"admin";children:React.ReactNode}){
  const pathname=usePathname(); const {user}=useCurrentUser();
  const links = role==="admin"?ADMIN:CUSTOMER;
  const active = (href:string)=> href==="/dashboard/customer"||href==="/dashboard/admin" ? pathname===href : pathname.startsWith(href);
  const sidebar = <div className="p-4">
    <div className="flex items-center gap-3 px-2 py-3">{user?.image?<img src={user.image} alt="" className="size-11 rounded-full object-cover"/>:<span className="size-11 rounded-full bg-primary text-primary-content grid place-items-center font-bold">{user?.name?.[0]||"U"}</span>}<div className="min-w-0"><p className="font-bold truncate">{user?.name}</p><p className="text-xs opacity-70 truncate">{user?.email}</p><span className="badge badge-secondary badge-sm capitalize">{role}</span></div></div>
    <ul className="menu w-full gap-1 mt-2">{links.map(l=><li key={l.href}><Link href={l.href} className={active(l.href)?"bg-primary text-primary-content font-semibold":""}><span aria-hidden>{l.icon}</span>{l.label}</Link></li>)}</ul>
    <div className="mt-6 px-2 text-xs opacity-60">Signed in as {role}</div>
  </div>;
  return <RoleGuard role={role}>
    <div className="mx-auto w-full max-w-7xl px-4 py-6 lg:flex lg:gap-6">
      <aside className="hidden lg:block w-72 shrink-0"><div className="sticky top-24 rounded-box bg-base-100 border border-base-300 shadow-sm">{sidebar}</div></aside>
      <div className="lg:hidden mb-4"><div className="dropdown"><div tabIndex={0} role="button" className="btn btn-outline w-full justify-between">{role==="admin"?"Admin menu":"Customer menu"}<span>☰</span></div><ul tabIndex={0} className="menu dropdown-content z-50 mt-2 w-full rounded-box bg-base-100 shadow p-2 border border-base-300">{links.map(l=><li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></div></div>
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  </RoleGuard>;
}
export function StatCard({label,value,sub}:{label:string;value:React.ReactNode;sub?:string}){
  return <div className="card bg-base-100 border border-base-300 shadow-sm"><div className="card-body py-5"><p className="text-sm opacity-70">{label}</p><p className="font-display text-3xl mt-1">{value}</p>{sub&&<p className="text-xs opacity-60 mt-1">{sub}</p>}</div></div>;
}
export function StatusBadge({status}:{status:string}){
  const map:Record<string,string>={pending:"badge-warning",confirmed:"badge-info",cancelled:"badge-error",completed:"badge-success",paid:"badge-success",unpaid:"badge-warning",refunded:"badge-neutral"};
  return <span className={`badge capitalize ${map[status]||"badge-ghost"}`}>{status}</span>;
}
