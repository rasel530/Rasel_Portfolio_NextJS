/**
 * Button styles and the anchor-based Button.
 *
 * `buttonClass` is exported separately so a real `<button type="submit">`
 * (the contact form) can share exactly the same visual language without
 * being forced into an anchor.
 */
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "quiet";
export type ButtonSize = "md" | "sm";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
  "disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-solid text-accent-solid-fg border border-transparent hover:bg-accent-solid-hover",
  secondary:
    "bg-surface text-ink border border-line-strong hover:border-accent hover:text-accent",
  quiet:
    "text-accent border border-transparent hover:bg-accent-tint px-0 underline-offset-4 hover:underline",
};

const SIZES: Record<ButtonSize, string> = {
  md: "px-5 py-2.5 text-sm",
  sm: "px-3.5 py-2 text-sm",
};

export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
): string {
  return cn(
    BASE,
    VARIANTS[variant],
    variant === "quiet" ? "text-sm" : SIZES[size],
    className,
  );
}

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

/** True for links that leave the current document. */
function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  const external = isExternal(href);

  return (
    <a
      href={href}
      className={buttonClass(variant, size, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
