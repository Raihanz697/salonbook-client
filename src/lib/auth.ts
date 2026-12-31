import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/salonbook";
const client = new MongoClient(uri);
const db = client.db();
export const mongoClient = client;

export const auth = betterAuth({
  database: mongodbAdapter(db, { client, transaction: false }),
  secret: process.env.BETTER_AUTH_SECRET || "dev-secret-change-in-production-32chars!!",
  baseURL: process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  emailAndPassword: { enabled: true, minPasswordLength: 6, maxPasswordLength: 128 },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "customer", input: true },
      isBlocked: { type: "boolean", required: false, defaultValue: false, input: false },
      phone: { type: "string", required: false, input: true },
    },
  },
});
export type SessionUser = typeof auth.$Infer.Session.user;
