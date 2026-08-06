import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import type { ContactInfo } from "@/types/profile";

interface ContactProps {
  contact: ContactInfo;
}

interface ContactLink {
  label: string;
  value: string;
  href: string;
  featured?: boolean;
}

export default function Contact({ contact }: ContactProps) {
  const whatsappNumber = contact.phone?.replace(/\D/g, "");
  const whatsappMessage = encodeURIComponent(
    "Hi Ahmed, I found your portfolio and would like to connect.",
  );

  const links: ContactLink[] = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    ...(whatsappNumber
      ? [
          {
            label: "WhatsApp",
            value: "Start a direct conversation",
            href: `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
            featured: true,
          },
        ]
      : []),
    ...(contact.social.linkedin
      ? [{ label: "LinkedIn", value: "Connect professionally", href: contact.social.linkedin }]
      : []),
    ...(contact.social.github
      ? [{ label: "GitHub", value: "Explore the code", href: contact.social.github }]
      : []),
  ];

  return (
    <Section
      id="contact"
      className="border-y border-ink/15 bg-paper text-ink !py-20 sm:!py-28 lg:!py-32"
    >
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/20 pt-4">
          <p className="technical-label text-cobalt">Contact / Start here</p>
          <p className="technical-label text-ink/35">{contact.location} / Available worldwide</p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[0.58fr_0.42fr] lg:items-end lg:gap-20">
          <div>
            <h2 className="max-w-4xl text-[clamp(3.5rem,7vw,7.5rem)] font-semibold leading-[0.84] tracking-[-0.07em]">
              Let&apos;s create
              <span className="mt-2 block text-cobalt">something useful.</span>
            </h2>
            <p className="mt-8 max-w-xl text-base leading-7 text-ink/55 sm:text-lg sm:leading-8">
              {contact.message}
            </p>
          </div>

          <div className="border-t border-ink/20">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group -mx-3 grid grid-cols-[5rem_1fr_auto] items-center gap-3 border-b px-3 py-5 transition-colors sm:grid-cols-[6rem_1fr_auto] ${
                  item.featured
                    ? "border-cobalt/25 bg-cobalt/[0.06] hover:bg-cobalt hover:text-white"
                    : "border-ink/15 hover:border-cobalt hover:bg-paper"
                }`}
                aria-label={item.label === "WhatsApp" ? "Start a WhatsApp conversation" : undefined}
              >
                <span
                  className={`font-mono text-[9px] uppercase tracking-[0.14em] ${
                    item.featured ? "text-cobalt group-hover:text-white/65" : "text-ink/35"
                  }`}
                >
                  {item.label}
                </span>
                <span className="truncate text-sm font-medium text-ink/65 group-hover:text-current">
                  {item.value}
                </span>
                <span className="flex size-9 items-center justify-center rounded-full border border-current/20 text-sm transition-transform group-hover:rotate-45">
                  {"\u2197"}
                </span>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}