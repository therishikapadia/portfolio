import Image from "next/image";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import type { Projects } from "@/types";

const linkClass =
  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors";

export default function ProjectCard({ project }: { project: Projects }) {
  const { name, description, highlights, url, image, hosted_url, technologies } =
    project;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left text-[#0a0a0a] dark:border-neutral-800 dark:bg-neutral-900 dark:text-white">
      {image && (
        <div className="relative aspect-[2.1] border-b border-neutral-200 dark:border-neutral-800">
          <Image
            src={image}
            alt={`${name} screenshot`}
            fill
            sizes="(min-width: 768px) 728px, 100vw"
            className="object-cover object-left-top"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-2xl">{name}</h3>
        <p>{description}</p>

        {highlights && (
          <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-600 dark:text-neutral-300">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <ul className="flex flex-wrap gap-2">
          {technologies.map((tech) => {
            const { name: techName, icon: Icon } =
              typeof tech === "string" ? { name: tech, icon: null } : tech;
            return (
              <li
                key={techName}
                className="flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs dark:border-neutral-700 dark:bg-neutral-800"
              >
                {Icon && <Icon className="size-4" />}
                {techName}
              </li>
            );
          })}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          {hosted_url && (
            <a
              href={hosted_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} live site`}
              className={`${linkClass} bg-blue-600 text-white hover:bg-blue-700`}
            >
              Live site
              <FaArrowUpRightFromSquare className="size-3" />
            </a>
          )}
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} source code`}
              className={`${linkClass} border border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800`}
            >
              <SiGithub className="size-4" />
              Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
