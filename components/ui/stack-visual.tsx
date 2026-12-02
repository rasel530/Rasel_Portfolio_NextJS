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
      <figure className="h-full rounded-2xl border border-line bg-surface/70 p-5">
        <figcaption className="text-xs font-semibold uppercase tracking-[0.18em] text-body">
          Production stacks
        </figcaption>

        <div className="mt-4 flex flex-col">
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
