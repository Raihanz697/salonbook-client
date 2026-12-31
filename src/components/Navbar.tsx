"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession, signOut } from "@/lib/auth-client";
import { clearStoredJwt, fetchBackendJwt } from "@/lib/api";
import { useEffect } from "react";

export default function Navbar(){
  const {data:session, isPending} = useSession();
  const user = session?.user as any;
  const router = useRouter();
  useEffect(()=>{ if(user?.email) fetchBackendJwt(user.email); },[user?.email]);
  async function logout(){ await signOut(); clearStoredJwt(); toast.success("Signed out"); router.push("/"); router.refresh(); }
  const dash = user?.role==="admin"?"/dashboard/admin":"/dashboard/customer";
  return (
  <header className="navbar bg-neutral text-neutral-content sticky top-0 z-50 shadow-lg px-4 lg:px-10">
    <div className="navbar-start">
      <div className="dropdown">
        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden" aria-label="Open menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></div>
        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 w-56 rounded-box bg-base-100 text-base-content p-2 shadow z-50">
          <li><Link href="/">Home</Link></li><li><Link href="/services">Browse Services</Link></li>
          {user && <li><Link href={dash}>Dashboard</Link></li>}
          {!user && <><li><Link href="/signin">Sign In</Link></li><li><Link href="/signup">Sign Up</Link></li></>}
        </ul>
      </div>
      <Link href="/" className="flex items-center gap-2">
        <span className="grid size-10 place-items-center rounded-full bg-secondary text-secondary-content font-display text-xl font-bold">S</span>
        <span className="font-display text-2xl font-semibold tracking-tight">Salon<span className="text-secondary">Book</span></span>
      </Link>
    </div>
    <nav className="navbar-center hidden lg:flex" aria-label="Primary">
      <ul className="menu menu-horizontal px-1 font-medium">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/services">Browse Services</Link></li>
        {user && <li><Link href={dash}>Dashboard</Link></li>}
      </ul>
    </nav>
    <div className="navbar-end gap-2">
      {isPending ? <span className="loading loading-spinner loading-sm"/> : user ? (
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost gap-2 px-2">
            {user.image ? <img src={user.image} alt="" className="size-9 rounded-full object-cover"/> : <span className="avatar avatar-placeholder"><span className="size-9 rounded-full bg-primary text-primary-content grid place-items-center font-bold">{user.name?.[0]?.toUpperCase()||"U"}</span></span>}
            <span className="hidden sm:inline max-w-32 truncate">{user.name}</span>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 w-56 rounded-box bg-base-100 text-base-content p-2 shadow z-50">
            <li className="menu-title">{user.name}<span className="normal-case font-normal">{user.email}</span></li>
            <li><Link href={dash}>Dashboard</Link></li>
            <li><Link href={`${dash}/profile`}>My Profile</Link></li>
            <li><button onClick={logout}>Logout</button></li>
          </ul>
        </div>
      ) : <>
        <Link href="/signin" className="btn btn-ghost hidden sm:inline-flex">Sign In</Link>
        <Link href="/signup" className="btn btn-secondary">Sign Up</Link>
      </>}
    </div>
  </header>);
}
