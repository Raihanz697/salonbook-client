import { DEMO_SERVICES, IS_DEMO_ID } from "./demo-data";
import type { Appointment, Service, Transaction, SalonUser } from "./types";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const TOKEN_KEY = "salonbook_jwt";

export async function fetchBackendJwt(email: string): Promise<string | null> {
  try {
    const res = await fetch(`${API_URL}/api/auth/jwt`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }),
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => ({}));
    const token = data.token || data.jwt || data.accessToken;
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    return token || null;
  } catch { return null; }
}
export function getStoredJwt() { try { return sessionStorage.getItem(TOKEN_KEY); } catch { return null; } }
export function clearStoredJwt() { try { sessionStorage.removeItem(TOKEN_KEY); } catch {} }

async function headers(email?: string): Promise<Record<string,string>> {
  let token = getStoredJwt();
  if (!token && email) token = await fetchBackendJwt(email);
  const h: Record<string,string> = { "Content-Type": "application/json" };
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}
function unwrap(data: unknown, keys: string[]): unknown[] {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    for (const k of keys) { const v = (data as Record<string,unknown>)[k]; if (Array.isArray(v)) return v; }
    if ((data as Record<string,unknown>).data) return unwrap((data as Record<string,unknown>).data, keys);
  }
  return [];
}
async function request<T>(path: string, opts: RequestInit = {}, email?: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { ...opts, headers: { ...(await headers(email)), ...(opts.headers||{}) } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as {message?:string}).message || `Request failed (${res.status})`);
  return data as T;
}
const normService = (s: Service): Service => ({ ...s, _id: s._id || s.id || "", isActive: s.isActive !== false });

export async function getServices(params: {search?:string; category?:string; sort?:string; email?:string} = {}): Promise<{services: Service[]; isDemo: boolean}> {
  const q = new URLSearchParams();
  if (params.search) q.set("search", params.search);
  if (params.category && params.category!=="All") q.set("category", params.category);
  if (params.sort) q.set("sort", params.sort);
  try {
    const data = await request<unknown>(`/api/services${q.toString()?`?${q}`:""}`, {}, params.email);
    let list = unwrap(data, ["services","data","result"]).map(x=>normService(x as Service)).filter(s=>s.isActive!==false && s.name);
    if (!list.length && Array.isArray(data)) list = data as Service[];
    if (!list.length) throw new Error("empty");
    // Client-side filter/sort as a safety net for backends that ignore params
    if (params.search) list = list.filter(s=>s.name.toLowerCase().includes(params.search!.toLowerCase()));
    if (params.category && params.category!=="All") list = list.filter(s=>s.category===params.category);
    if (params.sort==="price-asc") list=[...list].sort((a,b)=>a.price-b.price);
    if (params.sort==="price-desc") list=[...list].sort((a,b)=>b.price-a.price);
    return { services: list, isDemo:false };
  } catch {
    let list = [...DEMO_SERVICES];
    if (params.search) list=list.filter(s=>s.name.toLowerCase().includes(params.search!.toLowerCase()));
    if (params.category && params.category!=="All") list=list.filter(s=>s.category===params.category);
    if (params.sort==="price-asc") list.sort((a,b)=>a.price-b.price);
    if (params.sort==="price-desc") list.sort((a,b)=>b.price-a.price);
    return { services:list, isDemo:true };
  }
}
export async function getService(id:string, email?:string): Promise<Service|null> {
  if (IS_DEMO_ID(id)) return DEMO_SERVICES.find(s=>s._id===id) || null;
  try {
    const data = await request<unknown>(`/api/services/${id}`, {}, email);
    const svc = ((data as {service?:Service})?.service || data) as Service;
    if (!svc?.name) throw new Error("not found");
    return normService(svc);
  } catch {
    const {services}=await getServices({email}); return services.find(s=>s._id===id)||null;
  }
}
export const createService = (body: Record<string,unknown>, email?:string)=>request(`/api/services`,{method:"POST",body:JSON.stringify(body)},email);
export const updateService = (id:string, body: Record<string,unknown>, email?:string)=>request(`/api/services/${id}`,{method:"PATCH",body:JSON.stringify(body)},email);
export const deleteService = (id:string, email?:string)=>request(`/api/services/${id}`,{method:"DELETE"},email);
export const createAppointment = (body: Record<string,unknown>, email?:string)=>request(`/api/appointments`,{method:"POST",body:JSON.stringify(body)},email);
export async function getMyAppointments(email?:string): Promise<Appointment[]> {
  try { const d=await request<unknown>(`/api/appointments/my`,{},email); return unwrap(d,["appointments","data"]) as Appointment[]; }
  catch { try { const d=await request<unknown>(`/api/appointments?email=${encodeURIComponent(email||"")}`,{},email); return unwrap(d,["appointments","data"]) as Appointment[]; } catch { return []; } }
}
export async function getAllAppointments(email?:string): Promise<Appointment[]> {
  try { const d=await request<unknown>(`/api/appointments`,{},email); return unwrap(d,["appointments","data"]) as Appointment[]; } catch { return []; }
}
export const patchAppointment = (id:string, body:Record<string,unknown>, email?:string)=>request(`/api/appointments/${id}`,{method:"PATCH",body:JSON.stringify(body)},email);
export const cancelAppointment=(id:string,email?:string)=>patchAppointment(id,{status:"cancelled"},email);
export const confirmAppointment=(id:string,email?:string)=>patchAppointment(id,{status:"confirmed"},email);
export async function payAppointment(id:string,email?:string): Promise<string> {
  // Try several conventional checkout endpoints
  const attempts: Array<()=>Promise<unknown>> = [
    ()=>request(`/api/appointments/${id}/pay`,{method:"POST",body:JSON.stringify({})},email),
    ()=>request(`/api/payments/create-checkout-session`,{method:"POST",body:JSON.stringify({appointmentId:id})},email),
    ()=>request(`/api/payment/checkout`,{method:"POST",body:JSON.stringify({appointmentId:id})},email),
  ];
  let lastErr: unknown;
  for (const fn of attempts) { try { const d=await fn() as {url?:string;checkoutUrl?:string}; const url=d.url||d.checkoutUrl; if (url) return url; } catch(e){ lastErr=e; } }
  throw lastErr instanceof Error? lastErr : new Error("Could not start checkout");
}
export async function getUsers(email?:string): Promise<SalonUser[]> {
  try { const d=await request<unknown>(`/api/users`,{},email); return unwrap(d,["users","data"]) as SalonUser[]; } catch { return []; }
}
export const setUserBlocked=(id:string,blocked:boolean,email?:string)=>request(`/api/users/${id}`,{method:"PATCH",body:JSON.stringify({isBlocked:blocked})},email);
export async function getTransactions(email?:string): Promise<Transaction[]> {
  try { const d=await request<unknown>(`/api/transactions`,{},email); return unwrap(d,["transactions","data"]) as Transaction[]; } catch { return []; }
}
export async function getAdminStats(email?:string) {
  try { return await request<Record<string,number>>(`/api/stats`,{},email); } catch { return null; }
}
export async function uploadToImgBB(file: File): Promise<string> {
  const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!key) throw new Error("ImgBB API key is not configured (NEXT_PUBLIC_IMGBB_API_KEY). Paste an image URL instead.");
  const fd = new FormData(); fd.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method:"POST", body:fd });
  const data = await res.json().catch(()=>({}));
  if (!res.ok || !data?.data?.url) throw new Error(data?.error?.message || "ImgBB upload failed");
  return data.data.url as string;
}
export function validatePassword(pw:string): string|null {
  if (pw.length<6) return "Password must be at least 6 characters.";
  if (!/[A-Z]/.test(pw)) return "Password must include at least one uppercase letter.";
  if (!/[a-z]/.test(pw)) return "Password must include at least one lowercase letter.";
  return null;
}
