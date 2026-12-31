export type Role = "customer" | "admin";
export interface SalonUser {
  id: string; _id?: string; name: string; email: string; image?: string | null;
  role?: Role | string; isBlocked?: boolean; phone?: string | null; createdAt?: string;
}
export interface Service {
  _id: string; id?: string; name: string; category: string; price: number; duration: number;
  description: string; image: string; isActive?: boolean; rating?: number;
}
export type AppointmentStatus = "pending" | "confirmed" | "cancelled" | "completed";
export type PaymentStatus = "unpaid" | "paid" | "refunded";
export interface Appointment {
  _id: string; serviceId?: string; service?: Service | { _id?: string; name?: string; price?: number; image?: string };
  serviceName?: string; price?: number; userEmail?: string; customerEmail?: string; customerName?: string;
  date: string; time: string; message?: string; status: AppointmentStatus;
  paymentStatus?: PaymentStatus; payment?: PaymentStatus; transactionId?: string; createdAt?: string;
}
export interface Transaction {
  _id: string; appointmentId?: string; email?: string; customerEmail?: string; amount: number; price?: number;
  transactionId?: string; stripeSessionId?: string; status?: string; date?: string; createdAt?: string; serviceName?: string;
}
export const TIME_SLOTS = ["09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","12:30 PM","02:00 PM","02:30 PM","03:00 PM","03:30 PM","04:00 PM","04:30 PM","05:00 PM","05:30 PM","06:00 PM","06:30 PM","07:00 PM"] as const;
export const CATEGORIES = ["Haircut","Hair Color","Hair Spa","Shave & Beard","Facial","Manicure & Pedicure","Bridal","Massage"] as const;
export function serviceId(s: Service) { return s._id || s.id || ""; }
export function appointmentPrice(a: Appointment) { return a.price ?? a.service?.price ?? 0; }
export function appointmentServiceName(a: Appointment) { return a.serviceName || a.service?.name || "Salon service"; }
