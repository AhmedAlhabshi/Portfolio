import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

import { profile, education, contact } from "@/data/profile";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import { featuredProjects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      <Hero profile={profile} />
      <Projects projects={featuredProjects} />
      <About profile={profile} />
      <Experience experience={experience} />
      <Skills skills={skills} />
      <Education education={education} />
      <Achievements achievements={achievements} />
      <Certifications certifications={certifications} />
      <Contact contact={contact} />
    </>
  );
}
