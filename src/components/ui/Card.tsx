import { HTMLAttributes, ReactNode } from "react";
import styles from "./Card.module.css";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "elevated" | "interactive";
}

export function Card({ 
  children, 
  variant = "default",
  className = "",
  ...props 
}: CardProps) {
  const rootClassName = [
    styles.card,
    styles[variant],
    className
  ].filter(Boolean).join(" ");

  return (
    <div className={rootClassName} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`${styles.header} ${className}`} {...props}>{children}</div>;
}

export function CardContent({ children, className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`${styles.content} ${className}`} {...props}>{children}</div>;
}
