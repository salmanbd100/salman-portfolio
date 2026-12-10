import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { CtaBand } from "@/components/cta-band";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/blog/json-ld";
import { AUTHOR, SITE_URL, absoluteUrl } from "@/lib/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: AUTHOR.name,
  url: SITE_URL,
  email: "salman.bd100@gmail.com",
  image: absoluteUrl("/profile.jpg"),
  jobTitle: AUTHOR.role,
  worksFor: { "@type": "Organization", name: "Cefalo" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Dhaka" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "Bangladesh",
  },
  sameAs: [
    "https://www.linkedin.com/in/salmanbd/",
    "https://github.com/salmanbd100",
  ],
  knowsAbout: [
    "AI Agents",
    "Agentic AI Development",
    "LLM Applications",
    "Forward Deployed Engineering",
    "TypeScript",
    "React",
    "Next.js",
    "Svelte",
    "Node.js",
    "Full-Stack Development",
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={person} />
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <CtaBand />
      <Contact />
      <Footer />
    </>
  );
}
