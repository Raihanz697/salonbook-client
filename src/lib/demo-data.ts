import type { Service } from "./types";
// Fallback catalogue shown when the Express API is unreachable, so the
// public UI always demonstrates the intended experience.
export const DEMO_SERVICES: Service[] = [
  { _id:"demo-1", name:"Signature Haircut & Style", category:"Haircut", price:45, duration:60, rating:4.9, image:"https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80", description:"Consultation, precision cut, wash and a finish styled to your face shape and hair texture." },
  { _id:"demo-2", name:"Balayage Colour Refresh", category:"Hair Color", price:120, duration:150, rating:4.8, image:"https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80", description:"Hand-painted dimension with gloss, toner and bond care for soft, lived-in colour." },
  { _id:"demo-3", name:"Keratin Hair Spa Ritual", category:"Hair Spa", price:85, duration:90, rating:4.9, image:"https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80", description:"Deep repair masque, steam treatment and scalp massage for shine and strength." },
  { _id:"demo-4", name:"Hot Towel Shave & Beard Trim", category:"Shave & Beard", price:35, duration:45, rating:4.7, image:"https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80", description:"Classic hot-towel ritual, razor finish and beard sculpting with nourishing oils." },
  { _id:"demo-5", name:"Glow Facial & Radiance Boost", category:"Facial", price:65, duration:75, rating:4.8, image:"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80", description:"Cleanse, exfoliation, extraction and hydration tailored to your skin type." },
  { _id:"demo-6", name:"Spa Manicure & Pedicure", category:"Manicure & Pedicure", price:55, duration:80, rating:4.9, image:"https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80", description:"Soak, scrub, massage and polish — plus cuticle care for hands that feel renewed." },
  { _id:"demo-7", name:"Bridal Hair & Makeup Trial", category:"Bridal", price:180, duration:180, rating:5.0, image:"https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=900&q=80", description:"A full rehearsal of hair and makeup so your wedding day feels effortless." },
  { _id:"demo-8", name:"Aromatherapy Massage", category:"Massage", price:70, duration:60, rating:4.8, image:"https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80", description:"Warm oils, pressure tailored to you, and time to simply exhale." },
];
export const IS_DEMO_ID = (id:string)=> id.startsWith("demo-");
