/**
 * The RASEL.DEV wordmark.
 *
 * Used in the header and footer. The `.DEV` suffix takes the accent colour, and
 * the glow comes from the theme tokens, so the same mark reads correctly in
 * both light and dark mode without a second asset.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={`font-mono text-base font-bold tracking-[0.12em] text-ink ${className ?? ""}`}
    >
      RASEL
      <span className="text-accent [text-shadow:0_0_12px_var(--glow)]">.DEV</span>
    </span>
  );
}
