import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";

/**
 * A restrained technical visual for the About section.
 *
 * The reference mockup pairs the biography with a stock desk photograph.
 * Inventing a workspace photo would be dishonest, so the supporting visual is
 * a small diagram of the two production stacks that the work actually runs on.
 * It is plain markup styled with design tokens, so it themes correctly and
 * costs no extra bytes.
 */
const layers = [
  { id: "ui", role: "Interface", stack: "Next.js · React · Blade · Tailwind" },
  { id: "api", role: "Application & API", stack: "Laravel · Node.js · Express" },
  { id: "data", role: "Data & Cache", stack: "PostgreSQL · MySQL · Redis" },
] as const;

export function StackVisual() {
  return (
    <RevealOnScroll className="h-full">
      <figure className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface/70 p-5 backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_0_32px_var(--glow)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />
        <figcaption className="relative text-xs font-semibold uppercase tracking-[0.18em] text-body">
          Production stacks
        </figcaption>

        <div className="relative mt-4 flex flex-col">
          {layers.map((layer, index) => (
            <div key={layer.id}>
              <div className="rounded-lg border border-line bg-surface-alt px-4 py-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-body">
                  {layer.role}
                </p>
                <p className="mt-1 font-mono text-sm text-ink">{layer.stack}</p>
              </div>
              {index < layers.length - 1 && (
                <span
                  aria-hidden="true"
                  className="mx-auto block h-4 w-px bg-line-strong"
                />
              )}
            </div>
          ))}
        </div>
      </figure>
    </RevealOnScroll>
  );
}
