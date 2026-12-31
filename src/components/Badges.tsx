export function StatCard({label,value,sub}:{label:string;value:React.ReactNode;sub?:string}){
  return <div className="card bg-base-100 border border-base-300 shadow-sm"><div className="card-body py-5"><p className="text-sm opacity-70">{label}</p><p className="font-display text-3xl mt-1">{value}</p>{sub&&<p className="text-xs opacity-60 mt-1">{sub}</p>}</div></div>;
}
const BADGE_MAP: Record<string,string> = {pending:"badge-warning",confirmed:"badge-info",cancelled:"badge-error",completed:"badge-success",paid:"badge-success",unpaid:"badge-warning",refunded:"badge-neutral"};
export function StatusBadge({status}:{status:string}){
  return <span className={`badge capitalize ${BADGE_MAP[status]||"badge-ghost"}`}>{status}</span>;
}
