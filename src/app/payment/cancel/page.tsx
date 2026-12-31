import Link from "next/link";
export default function PaymentCancel(){ return <main className="mx-auto max-w-xl px-6 py-20 text-center">
  <div className="mx-auto grid size-20 place-items-center rounded-full bg-error text-error-content text-4xl font-bold">×</div>
  <h1 className="font-display text-4xl mt-6">Payment cancelled</h1>
  <p className="mt-3 opacity-80">No charge was made. Your appointment is still saved — you can pay whenever you are ready.</p>
  <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/dashboard/customer/appointments" className="btn btn-primary">Back to My Appointments</Link><Link href="/services" className="btn btn-outline">Browse services</Link></div>
</main>; }
