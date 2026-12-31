"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { PageSkeleton } from "./Skeletons";
export default function RoleGuard({ role, children }: { role?: "customer"|"admin"; children: React.ReactNode }){
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const user = session?.user as any;
  useEffect(()=>{
    if (isPending) return;
    if (!user) { router.replace("/signin"); return; }
    if (user.isBlocked) { toast.error("Your account has been blocked. Please contact the salon."); router.replace("/"); return; }
    if (role==="admin" && user.role!=="admin") { toast.error("Admins only area."); router.replace("/dashboard/customer"); return; }
    if (role==="customer" && user.role==="admin") { toast.error("This area is for customers."); router.replace("/dashboard/admin"); return; }
  },[isPending,user,role,router]);
  if (isPending || !user) return <PageSkeleton/>;
  if (user.isBlocked) return <div className="mx-auto max-w-lg p-10 text-center"><h1 className="font-display text-3xl">Account blocked</h1><p className="mt-2 opacity-80">This account cannot access SalonBook. Please contact support.</p></div>;
  if (role==="admin" && user.role!=="admin") return <PageSkeleton/>;
  if (role==="customer" && user.role==="admin") return <PageSkeleton/>;
  return <>{children}</>;
}
export function useCurrentUser(){
  const {data:session, isPending} = useSession();
  return { user: session?.user as any, isPending };
}
