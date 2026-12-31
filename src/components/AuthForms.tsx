"use client";
import toast from "react-hot-toast";
import { signIn } from "@/lib/auth-client";
export function GoogleButton({label="Continue with Google"}:{label?:string}){
  async function go(){
    try{ await signIn.social({provider:"google", callbackURL:"/dashboard/customer"}); }
    catch(e:any){ toast.error(e?.message||"Google sign-in failed. Is it configured on the server?"); }
  }
  return <button type="button" onClick={go} className="btn btn-outline w-full gap-2"><span aria-hidden className="font-bold">G</span>{label}</button>;
}
export function Divider(){ return <div className="divider text-xs opacity-60">OR</div>; }
