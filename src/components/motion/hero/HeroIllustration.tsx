import SiteImage from "@/components/SiteImage";
import { heroImagePath, type HeroScene } from "@/content/hero-art";
import { Playback } from "./Playback";
import { Database } from "./Database";
import { Repair, Blank, Critical, Emergency, Gateway, Server, Modules, Missing, Redirect, Access, Mail, Reset } from "./Repairs";
import { Speed, Vitals, Memory, Overload, Restore, Migration, Platform, Transfer, Update, Upload } from "./Performance";
import { Security, Audit, Malware, Intruder, Warning, Ssl, Spam, Diagnosis } from "./Security";
import { Code, Developer, Design, Layout, Redesign, Theme, Plugin, Search, Agency, Support } from "./Development";
import { Care, Maintenance, Store, Storebuild, Storecare, Cart, Checkout, Receipt } from "./Commerce";

const scenes = {
  access: Access,
  agency: Agency,
  audit: Audit,
  blank: Blank,
  care: Care,
  cart: Cart,
  checkout: Checkout,
  code: Code,
  critical: Critical,
  database: Database,
  design: Design,
  developer: Developer,
  diagnosis: Diagnosis,
  emergency: Emergency,
  gateway: Gateway,
  intruder: Intruder,
  layout: Layout,
  mail: Mail,
  maintenance: Maintenance,
  malware: Malware,
  memory: Memory,
  migration: Migration,
  missing: Missing,
  modules: Modules,
  overload: Overload,
  platform: Platform,
  plugin: Plugin,
  receipt: Receipt,
  redesign: Redesign,
  redirect: Redirect,
  repair: Repair,
  reset: Reset,
  restore: Restore,
  search: Search,
  security: Security,
  server: Server,
  spam: Spam,
  speed: Speed,
  ssl: Ssl,
  store: Store,
  storebuild: Storebuild,
  storecare: Storecare,
  support: Support,
  theme: Theme,
  transfer: Transfer,
  update: Update,
  upload: Upload,
  vitals: Vitals,
  warning: Warning,
} satisfies Record<HeroScene, React.ComponentType>;

export function HeroIllustration({ scene }: { scene: HeroScene }) {
  const Sequence = scenes[scene];
  return (
    <Playback key={scene}>
      <SiteImage
        src={heroImagePath(scene)}
        alt=""
        width={1200}
        height={800}
        preload
        sizes="(min-width: 1200px) 544px, (min-width: 768px) 46vw, (min-width: 512px) 480px, 94vw"
        className="w-full object-contain"
      />
      <div className="absolute inset-0 [contain:layout_paint]" style={{ visibility: "hidden" }}
        aria-hidden="true" data-scene={scene}>
        <Sequence />
      </div>
    </Playback>
  );
}
