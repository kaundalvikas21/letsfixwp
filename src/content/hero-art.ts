import { hubIds, serviceIds } from "@/config/routes";
import type { Guide } from "./schema";

// Keys are content IDs. The WooCommerce maintenance service and the WooCommerce hub
// have the same URL segment but cover different work.
const serviceScenes = {
  "wordpress-fix": "repair",
  "wordpress-security": "security",
  "wordpress-maintenance": "care",
  "wordpress-performance-migration": "speed",
  "wordpress-development": "code",
  woocommerce: "store",

  emergency: "emergency",
  "critical-error": "critical",
  "white-screen": "blank",
  "database-connection-error": "database",
  "server-errors": "server",
  "plugin-theme-conflict": "modules",
  "update-php-errors": "update",
  "login-redirect-issues": "access",
  "email-not-sending": "mail",
  "elementor-issues": "layout",
  "site-recovery": "restore",
  "malware-removal": "malware",
  "blacklist-removal": "warning",
  "seo-spam-cleanup": "spam",
  "audit-hardening": "audit",
  "care-plans": "care",
  "maintenance-woocommerce": "storecare",
  "white-label": "agency",
  "support-hours": "support",
  "speed-optimization": "speed",
  "hosting-migration": "migration",
  "platform-migration": "platform",
  "website-design": "design",
  "custom-theme": "theme",
  "custom-plugin": "plugin",
  redesign: "redesign",
  "hire-developer": "developer",
  "seo-services": "search",
  "woocommerce-development": "storebuild",
  "woocommerce-fixes": "cart",
  "payment-gateway-gst": "checkout",
  "shopify-migration": "transfer",
} as const;

export const heroArt: Record<string, HeroScene> = serviceScenes;

for (const id of [...hubIds, ...serviceIds]) {
  if (!heroArt[id]) throw new Error(`Missing hero illustration for ${id}`);
}

// Use the service scene unless the guide describes a more specific symptom.
const guideOverrides = {
  "502-bad-gateway": "gateway",
  "core-web-vitals-failing": "vitals",
  "high-server-load": "overload",
  "http-error-uploading-images": "upload",
  "login-redirect-loop": "redirect",
  "memory-exhausted-error": "memory",
  "migration-failed": "migration",
  "mixed-content-ssl-errors": "ssl",
  "password-reset-not-working": "reset",
  "payment-gateway-errors": "checkout",
  "posts-returning-404": "missing",
  "redirect-hack": "redirect",
  "site-down-after-update": "update",
  "stuck-in-maintenance-mode": "maintenance",
  "theme-broken": "layout",
  "too-many-redirects": "redirect",
  "unknown-admin-users": "intruder",
  "woocommerce-emails-not-sending": "receipt",
} as const;

type Values<T> = T[keyof T];
export type HeroScene = Values<typeof serviceScenes> | Values<typeof guideOverrides> | "diagnosis";
const guideScenes: Partial<Record<string, HeroScene>> = guideOverrides;

export function heroImagePath(scene: HeroScene) {
  return `/hero-illustrations/${scene}.webp`;
}

export function guideArt(guide: Guide) {
  return guideScenes[guide.slug] ?? heroArt[guide.parentService];
}
