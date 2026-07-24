import Link from "next/link";
import { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

interface BaseProps {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

type ButtonAsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: never;
};

type ButtonAsLink = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({ 
  variant = "primary", 
  fullWidth = false, 
  className = "", 
  children, 
  ...props 
}: ButtonProps) {
  const rootClassName = [
    styles.button,
    styles[variant],
    fullWidth ? styles.fullWidth : "",
    className
  ].filter(Boolean).join(" ");

  if (props.href) {
    return (
      <Link className={rootClassName} {...(props as ButtonAsLink)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={rootClassName} {...(props as ButtonAsButton)}>
      {children}
    </button>
  );
}
