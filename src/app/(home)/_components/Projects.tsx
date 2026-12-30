import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import type { Projects as ProjectsType } from "@/types";
import Link from "next/link";
import { MotionDiv } from "@/components/Framer";
import { Variants } from "framer-motion";

interface Props {
  projects: ProjectsType[];
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] },
  },
};

export default function Projects({ projects }: Props) {
  return (
    <Section text="Featured Projects" href="projects">
      <MotionDiv
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid gap-8"
      >
        {projects.slice(0, 5).map((project) => (
          <MotionDiv key={project.name} variants={fadeInUp}>
            <ProjectCard project={project} />
          </MotionDiv>
        ))}
      </MotionDiv>

      <MotionDiv
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-10 flex justify-center"
      >
        <Button
          asChild
          variant="secondary"
          className="rounded-full bg-[#0a0a0a] px-5 py-2 text-white hover:bg-gray-800 dark:bg-white dark:text-[#0a0a0a] dark:hover:bg-gray-200"
        >
          <Link href="/projects">View All Projects</Link>
        </Button>
      </MotionDiv>
    </Section>
  );
}
