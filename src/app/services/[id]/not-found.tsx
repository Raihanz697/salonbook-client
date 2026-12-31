import Link from "next/link";
export default function NotFound(){ return <main className="mx-auto max-w-xl px-6 py-24 text-center"><h1 className="font-display text-3xl">Service not found</h1><p className="mt-2 opacity-80">This service does not exist or may have been removed.</p><Link href="/services" className="btn btn-primary mt-6">Browse services</Link></main>; }
