import { Variants } from "framer-motion";
import { MotionDiv, MotionSection, MotionH1, MotionP } from "@/components/Framer";
import RotatingText from "@/components/ui/RotatingText";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/constants";

interface Props {
  name: string;
  image: string;
  specialty: string[];
  summary: string;
  availability: string;
  location: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] },
  },
};

export default function Hero({
  name,
  image,
  specialty,
  summary,
  availability,
  location
}: Props) {

  return (
    <MotionSection
      id="hero"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="pt-6 pb-4 text-[#0a0a0a] md:pt-8 dark:text-white"
    >
      <MotionDiv
        viewport={{ once: true }}
        variants={fadeInUp} className="flex justify-center">
        <div className="mb-4 inline-block flex-shrink-0 rotate-[5deg] bg-[#0a0a0a] p-3 sm:mb-6 md:h-44 md:w-40 md:rotate-[7deg] dark:bg-white">
          <Image
            src={`https://images.weserv.nl/?url=${image}&output=webp`}
            width={190}
            height={190}
            alt={name ?? ""}
            className="size-32 object-cover md:size-full"
          />
        </div>
      </MotionDiv>

      <MotionDiv
        viewport={{ once: true }}
        variants={containerVariants}
        className="flex flex-col items-center justify-center text-center"
      >
          <MotionH1
            variants={fadeInUp}
            className="mb-1 text-4xl text-neutral-900 sm:text-7xl md:text-8xl dark:text-white">
            {name}
          </MotionH1>

        <MotionDiv
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mt-2 mb-4 text-2xl font-bold text-blue-500 sm:text-4xl md:text-5xl dark:text-blue-500"
        >
          <RotatingText
            texts={specialty}
            mainClassName="inline font-bold"
            splitBy="words"
            rotationInterval={2000}
            auto={true}
          />
        </MotionDiv>

        <MotionP
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-5 text-lg font-normal sm:mb-8 md:text-xl">
          {summary}
        </MotionP>

        <MotionDiv
          viewport={{ once: true }}
          variants={fadeInUp}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
          >
            View projects
          </a>
          <a
            href={SITE_CONFIG.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-neutral-300 px-6 py-3 font-medium transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            Resume
          </a>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="rounded-full border border-neutral-300 px-6 py-3 font-medium transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            Email me
          </a>
        </MotionDiv>

        <MotionP
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mt-5 text-sm text-neutral-600 dark:text-neutral-400"
        >
          {availability} · {location}
        </MotionP>
      </MotionDiv>
    </MotionSection>
  );
}
