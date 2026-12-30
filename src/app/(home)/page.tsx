import { SITE_CONTENT } from "@/lib/constants";
import Hero from "@/app/(home)/_components/Hero";
import Skills from "@/app/(home)/_components/Skills";
import Experience from "@/app/(home)/_components/Experience";
import Education from "@/app/(home)/_components/Education";
import Projects from "@/app/(home)/_components/Projects";
import Certifications from "@/app/(home)/_components/Certifications";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
        <Hero {...SITE_CONTENT.hero} />
        <Experience experience={SITE_CONTENT.experience} />
        <Projects projects={SITE_CONTENT.projects} />
        <Skills skills={SITE_CONTENT.skills} />
        <Education education={SITE_CONTENT.education} />
        <Certifications certifications={SITE_CONTENT.certifications} />
        <Footer />
    </>
  );
}
