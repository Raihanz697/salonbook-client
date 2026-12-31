import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const fraunces = Fraunces({ variable:"--font-fraunces", subsets:["latin"], weight:["500","600","700"] });
const manrope = Manrope({ variable:"--font-manrope", subsets:["latin"] });
export const metadata: Metadata = { title:"SalonBook — Salon Appointment Booking", description:"Book hair, skin, nail and bridal salon services online." };
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" data-theme="salon" className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}>
    <body className="min-h-full flex flex-col bg-base-100 text-base-content"><a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] btn btn-secondary btn-sm">Skip to main content</a><Navbar/><div id="main-content" className="flex-1 flex flex-col">{children}</div><Footer/><Toaster position="top-right" /></body></html>;
}
