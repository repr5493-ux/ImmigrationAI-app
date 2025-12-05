import { Request } from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

// Lightweight, safe security middleware configuration.
// Keep config minimal so esbuild treats this as plain JS-friendly code.

const DEFAULT_ORIGINS = [
  "http://localhost:5000",
  "http://localhost:3000",
  "http://127.0.0.1:5000",
];

function getAllowedOrigins(): string[] {
  if (!process.env.ALLOWED_ORIGINS) return DEFAULT_ORIGINS;
  return process.env.ALLOWED_ORIGINS.split(",").map((s) => s.trim());
}

const allowedOrigins = getAllowedOrigins();

export const corsMiddleware = cors({
  origin: (origin: any, cb: (err: Error | null, allow?: boolean) => void) => {
    if (!origin) return cb(null, true);
    const o = String(origin).toLowerCase();
    const ok = allowedOrigins.some((a) => {
      const aa = a.toLowerCase();
      if (aa === o) return true;
      if (aa.includes("*")) {
        const pattern = new RegExp("^" + aa.replace(/\./g, "\\.").replace(/\*/g, ".*") + "$",
        );
        return pattern.test(o);
      }
      return false;
    });
    if (ok) return cb(null, true);
    // allow in non-production to avoid accidental lockouts
    if (process.env.NODE_ENV !== "production") return cb(null, true);
    return cb(new Error("Not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
});

export const helmetMiddleware = helmet({
  contentSecurityPolicy: false, // keep CSP off here to simplify builds; enable as needed
});

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.NODE_ENV === "production" ? 100 : 1000,
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
});

export const uploadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
});

export function sanitizeInput(input: string): string {
  if (!input) return "";
  return String(input).replace(/[<>]/g, "").trim();
}

export function normalizeEmail(email: string): string {
  return String(email || "").toLowerCase().trim();
}

export function isValidCountryCode(code: string): boolean {
  return /^[A-Z]{2}$/.test(String(code || "").toUpperCase());
}

const VALID_VISA_TYPES = new Set([
  "tourist",
  "business",
  "student",
  "work",
  "skilled_worker",
  "family",
  "opportunity_card",
  "permanent_resident",
  "refugee",
  "other",
]);

export function isValidVisaType(type: string): boolean {
  return VALID_VISA_TYPES.has(String(type || "").toLowerCase());
}
