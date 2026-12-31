import Link from "next/link";
export default function PaymentSuccess(){ return <main className="mx-auto max-w-xl px-6 py-20 text-center">
  <div className="mx-auto grid size-20 place-items-center rounded-full bg-success text-success-content text-4xl font-bold">✓</div>
  <h1 className="font-display text-4xl mt-6">Payment successful</h1>
  <p className="mt-3 opacity-80">Thank you — your appointment is paid and confirmed. A receipt has been recorded in your dashboard.</p>
  <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/dashboard/customer/appointments" className="btn btn-primary">View My Appointments</Link><Link href="/services" className="btn btn-outline">Book another service</Link></div>
</main>; }
