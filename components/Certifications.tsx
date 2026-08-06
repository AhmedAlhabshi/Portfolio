import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import type { Certification } from "@/types/profile";

interface CertificationsProps { certifications: Certification[]; }

export default function Certifications({ certifications }: CertificationsProps) {
  if (certifications.length === 0) return null;

  return (
    <Section id="certifications" eyebrow="Learning / Credentials" title="Still learning. Always." className="border-y border-ink/15 bg-card">
      <div className="mt-16 grid border-t border-ink/20 sm:mt-24 lg:grid-cols-2">
        {certifications.map((certification, index) => {
          const content = (
            <>
              <span className="font-mono text-[10px] text-cobalt">0{index + 1}</span>
              <div>
                <p className="technical-label text-ink/35">{certification.issuer} / {certification.date}</p>
                <h3 className="mt-3 text-lg font-semibold leading-6 tracking-[-0.02em]">{certification.name}</h3>
              </div>
              {certification.credentialUrl && <span className="ml-auto transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>}
            </>
          );
          const classes = `group flex min-h-full items-start gap-5 border-b border-ink/20 py-7 transition-colors hover:text-cobalt lg:px-7 ${index % 2 === 0 ? "lg:border-r" : ""}`;
          return (
            <Reveal key={`${certification.name}-${index}`} delay={(index % 2) * 60}>
              {certification.credentialUrl ? <a href={certification.credentialUrl} target="_blank" rel="noopener noreferrer" className={classes}>{content}</a> : <div className={classes}>{content}</div>}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
