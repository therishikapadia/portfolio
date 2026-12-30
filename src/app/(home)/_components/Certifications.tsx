import Section from "@/components/Section";
import type { Certification } from "@/types";

export default function Certifications({
  certifications,
}: {
  certifications: Certification[];
}) {
  return (
    <Section text="Certifications" href="certifications">
      <ul className="space-y-6 text-[#0a0a0a] dark:text-white">
        {certifications.map(({ name, issuer }) => (
          <li key={name}>
            <p className="text-lg">{name}</p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {issuer}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
