import SiteImage from "@/components/SiteImage";
import styles from "./CompanyBackdrop.module.css";

export function CompanyBackdrop() {
  return (
    <div className={styles.art} aria-hidden="true">
      <SiteImage
        src="/site_images/company/investigation.webp"
        width={1774}
        height={887}
        alt=""
        sizes="(max-width: 767px) 122vw, calc(200vw / 3)"
        preload
        className="hero-settle"
      />
    </div>
  );
}
