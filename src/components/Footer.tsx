import Link from "next/link";
import Year from "./Year";
export default function Footer(){
  return <footer className="bg-neutral text-neutral-content mt-auto">
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
      <div><div className="flex items-center gap-2"><span className="grid size-10 place-items-center rounded-full bg-secondary text-secondary-content font-display text-xl font-bold">S</span><span className="font-display text-2xl">SalonBook</span></div>
      <p className="mt-4 text-sm opacity-80 leading-relaxed">Book trusted salon appointments in minutes — hair, skin, nails and bridal care from stylists you will love, at times that suit your day.</p>
      <div className="mt-5 flex gap-3">{["Facebook","Instagram","Twitter","YouTube"].map(s=><a key={s} href="#" aria-label={s} className="btn btn-circle btn-sm btn-outline text-neutral-content hover:bg-secondary hover:text-secondary-content">{s[0]}</a>)}</div></div>
      <nav aria-label="Footer"><h3 className="font-bold mb-3">Explore</h3><ul className="space-y-2 text-sm opacity-90"><li><Link href="/">Home</Link></li><li><Link href="/services">Browse Services</Link></li><li><Link href="/signin">Sign In</Link></li><li><Link href="/signup">Sign Up</Link></li></ul></nav>
      <div><h3 className="font-bold mb-3">Contact & Visit</h3><address className="not-italic text-sm space-y-2 opacity-90"><p>12 Rosewater Lane, Gulshan<br/>Dhaka 1212, Bangladesh</p><p>hello@salonbook.example<br/>+880 1700-000000</p></address></div>
      <div><h3 className="font-bold mb-3">Opening Hours</h3><ul className="text-sm space-y-2 opacity-90"><li className="flex justify-between gap-4"><span>Sun – Thu</span><span>9:00 AM – 8:00 PM</span></li><li className="flex justify-between gap-4"><span>Friday</span><span>3:00 PM – 8:00 PM</span></li><li className="flex justify-between gap-4"><span>Saturday</span><span>9:00 AM – 9:00 PM</span></li></ul></div>
    </div>
    <div className="border-t border-white/10 py-4 text-center text-xs opacity-70">© <Year/> SalonBook. All rights reserved.</div>
  </footer>;
}
