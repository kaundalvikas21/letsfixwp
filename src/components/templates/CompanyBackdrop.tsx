import Image from "next/image";
import styles from "./CompanyBackdrop.module.css";

export function CompanyBackdrop() {
  return (
    <div className={styles.art} aria-hidden="true">
      <Image
        src="/site_images/company/investigation.webp"
        width={1774}
        height={887}
        alt=""
        sizes="(max-width: 767px) 122vw, 67vw"
        loading="eager"
        fetchPriority="high"
        className="hero-settle"
      />
    </div>
  );
}
