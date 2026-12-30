"use client";

import Section from "@/components/Section";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ProjectCard from "@/components/ProjectCard";
import { SITE_CONTENT } from "@/lib/constants";
import { Projects } from "@/types";
import { MotionDiv } from "@/components/Framer";
import { Variants, AnimatePresence } from "framer-motion";
import { useState } from "react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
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

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProjects =
    selectedCategory === "all"
      ? SITE_CONTENT.projects
      : SITE_CONTENT.projects.filter((p) => {
        const categories = Array.isArray(p.category)
          ? p.category.map((c) => c.toLowerCase())
          : [p.category.toLowerCase()];
        return categories.includes(selectedCategory.toLowerCase());
      });

  return (
    <div className="mb-1 flex justify-center text-center">
      <Section href="/projects" text="Projects">
        <MotionDiv
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <Select
            value={selectedCategory}
            onValueChange={(value) => setSelectedCategory(value)}
          >
            <SelectTrigger className="mb-8 flex items-center gap-2 border border-neutral-300 bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-800 hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700">
              <SelectValue placeholder="All" />
            </SelectTrigger>

            <SelectContent>
              {SITE_CONTENT.categories.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <AnimatePresence mode="wait">
            <ProjectGrid key={selectedCategory} projects={filteredProjects} />
          </AnimatePresence>
        </MotionDiv>
      </Section>
    </div>
  );
}

interface ProjectGridProps {
  projects: Projects[];
}

function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <MotionDiv
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2"
    >
      {projects.map((project) => (
        <MotionDiv key={project.name} variants={fadeInUp}>
          <ProjectCard project={project} />
        </MotionDiv>
      ))}
    </MotionDiv>
  );
}
