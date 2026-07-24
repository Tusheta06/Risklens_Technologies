import { HTMLAttributes } from "react";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  centered?: boolean;
  badge?: string;
}

export function SectionHeading({ 
  title, 
  description, 
  centered = false, 
  badge,
  className = "",
  ...props 
}: SectionHeadingProps) {
  return (
    <div 
      className={`${styles.container} ${centered ? styles.centered : ""} ${className}`} 
      {...props}
    >
      {badge && <span className={styles.badge}>{badge}</span>}
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
