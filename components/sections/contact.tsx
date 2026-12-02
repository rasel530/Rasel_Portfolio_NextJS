import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { Section } from "@/components/ui/section";
import { SocialLinks } from "@/components/ui/social-links";
import { contact } from "@/data/portfolio";
import { getTurnstileSiteKey } from "@/lib/turnstile";

/**
 * Section 8 — Contact.
 *
 * Only verified details are rendered: the email, phone number, location,
 * GitHub and LinkedIn all come from the owner or from his public GitHub
 * profile.
 */
export function ContactSection() {
  const details = [
    {
      id: "email",
      Icon: Mail,
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      id: "phone",
      Icon: Phone,
      label: "Phone",
      value: contact.phone.display,
      href: contact.phone.href,
    },
    {
      id: "location",
      Icon: MapPin,
      label: "Location",
      value: contact.location,
    },
  ] as const;

  return (
    <Section
      id="contact"
      title={contact.heading}
      description={contact.intro}
    >
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <dl className="flex flex-col gap-5">
            {details.map(({ id, Icon, label, value, ...rest }) => {
              const href = "href" in rest ? rest.href : undefined;
              return (
                <div key={id} className="flex gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-tint text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-body">
                      {label}
                    </dt>
                    <dd className="mt-0.5">
                      {href ? (
                        <a
                          href={href}
                          className="break-words text-sm font-medium text-ink transition-colors hover:text-accent"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-ink">
                          {value}
                        </span>
                      )}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>

          <div className="mt-8 border-t border-line pt-6">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-body">
              Find me online
            </h3>
            <SocialLinks className="mt-3" />
          </div>
        </div>

        <RevealOnScroll className="h-full">
          <div className="h-full rounded-2xl border border-line bg-surface/70 p-6 sm:p-8">
            <h3 className="text-base font-semibold text-ink">Send a message</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-body">
              All three fields are required. Your details are only used to reply
              to you.
            </p>
            <noscript>
              <p className="mt-4 rounded-lg border border-line bg-surface-alt p-3.5 text-sm text-body">
                This form needs JavaScript to send. Please email{" "}
                <a
                  href={`mailto:${contact.email}`}
                  className="font-medium text-accent underline underline-offset-4"
                >
                  {contact.email}
                </a>{" "}
                or call{" "}
                <a
                  href={contact.phone.href}
                  className="font-medium text-accent underline underline-offset-4"
                >
                  {contact.phone.display}
                </a>{" "}
                instead.
              </p>
            </noscript>
            <div className="mt-6">
              <ContactForm
                fallbackEmail={contact.email}
                turnstileSiteKey={getTurnstileSiteKey()}
              />
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </Section>
  );
}
