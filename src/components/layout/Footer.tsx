import Link from "next/link";
import { navigation, siteConfig } from "@/data/content";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo} aria-label="RiskLens Technologies Home">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M16 2L2 9L16 16L30 9L16 2Z" fill="var(--accent-primary)" fillOpacity="0.8"/>
                <path d="M2 23L16 30L30 23V9L16 16L2 9V23Z" fill="var(--accent-secondary)"/>
              </svg>
              <span className={styles.logoText}>{siteConfig.name}</span>
            </Link>
            <p className={styles.description}>{siteConfig.tagline}</p>
          </div>

          <div className={styles.linksColumn}>
            <h3 className={styles.linksHeader}>Platform</h3>
            <ul className={styles.linksList}>
              <li><Link href="/product" className={styles.link}>Product Overview</Link></li>
              <li><Link href="/product#features" className={styles.link}>Features</Link></li>
              <li><Link href="/pricing" className={styles.link}>Pricing</Link></li>
              <li><Link href="/product#integrations" className={styles.link}>Integrations</Link></li>
            </ul>
          </div>

          <div className={styles.linksColumn}>
            <h3 className={styles.linksHeader}>Company</h3>
            <ul className={styles.linksList}>
              <li><Link href="/contact" className={styles.link}>Contact Us</Link></li>
              <li><Link href="#" className={styles.link}>About Us</Link></li>
              <li><Link href="#" className={styles.link}>Careers</Link></li>
              <li><Link href="#" className={styles.link}>Blog</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className={styles.credit}>
            <a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer" className={styles.creditLink}>
              Built for Digital Heroes Training Task
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
