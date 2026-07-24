import Link from "next/link";
import { navigation, siteConfig } from "@/data/content";
import styles from "./Header.module.css";
import { Button } from "../ui/Button";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <Link href="/" className={styles.logo} aria-label="RiskLens Technologies Home">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M16 2L2 9L16 16L30 9L16 2Z" fill="var(--accent-primary)" fillOpacity="0.8"/>
            <path d="M2 23L16 30L30 23V9L16 16L2 9V23Z" fill="var(--accent-secondary)"/>
          </svg>
          <span className={styles.logoText}>{siteConfig.name}</span>
        </Link>

        <nav className={styles.nav} aria-label="Main Navigation">
          <ul className={styles.navList}>
            {navigation.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className={styles.navLink}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Button href="/contact" variant="primary">
            Request Demo
          </Button>
        </div>
      </div>
    </header>
  );
}
