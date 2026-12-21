import SiteImage from "@/components/SiteImage";
import { StudioLight } from "./StudioLight";
import styles from "./Studio.module.css";

// Coordinates match the painted lines on the monitor in the 1536 × 1024 artwork.
const codeLines = [562, 577, 593, 609, 624, 640, 655, 671, 687, 703, 719];

export function StudioArt() {
  return (
    <>
      <StudioLight />
      <div className={styles.artwork} aria-hidden="true">
        <SiteImage
          src="/site_images/company/studio.webp"
          alt=""
          width={1536}
          height={1024}
          sizes="(max-width: 900px) 100vw, 58.5vw"
          preload
        />
        <svg viewBox="0 0 1536 1024" fill="none">
          <defs>
            <radialGradient id="studio-lamp">
              <stop stopColor="#ffb13a" stopOpacity=".57" />
              <stop offset="1" stopColor="#ff6d21" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="475" cy="190" rx="205" ry="176" fill="url(#studio-lamp)" className={styles.glow} />
          {codeLines.map((y, i) => (
            <rect key={y} className={styles.shutter} style={{ animationDelay: `${i * 92}ms` }}
              x="518" y={y} width="222" height="13" fill="#16171b" />
          ))}
          <g strokeLinecap="round" strokeLinejoin="round">
            <circle className={styles.ring} cx="838" cy="636" r="63" pathLength="1"
              transform="rotate(-90 838 636)" stroke="#ff642f" strokeWidth="11" />
            <path className={styles.check} pathLength="1" d="M808 636 l21 21 41 -45" stroke="#ffefd0" strokeWidth="14" />
            <g stroke="#ffe8cc" strokeWidth="4" opacity=".65">
              <path className={styles.steam} d="M581 784 q-12 -12 0 -21 t0 -22" />
              <path className={styles.steam} style={{ animationDelay: "-1.6s" }} d="M603 782 q-12 -10 0 -19 t0 -23" />
            </g>
          </g>
        </svg>
      </div>
    </>
  );
}
