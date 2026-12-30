import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import Section from "@/components/Section";
import type { Experience as ExperienceType } from "@/types";

export default function Experience({
  experience,
}: {
  experience: ExperienceType[];
}) {
  return (
    <Section text="Experience" href="experience">
      <div className="text-[#0a0a0a] dark:text-white">
        <h3 className="text-xl">Freelance Full-Stack Developer</h3>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
          Paid client projects
        </p>

        {experience.map(({ client, link, points }) => (
          <div key={client} className="mt-8">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-lg font-semibold hover:underline"
            >
              {client}
              <FaArrowUpRightFromSquare className="size-3" />
            </a>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-neutral-600 dark:text-neutral-300">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
