import GetInTouch from "./components/GetInTouch";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import ScrollProgressBar from "./components/ScrollProgressBar";
import Skills from "./components/Skills";
import Work from "./components/Work";
import { SITE, SOCIAL_LINKS } from "./data/portfolio";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pulkit Sujaan",
  url: "https://pulkitsujaan.dev",
  jobTitle: "Full-Stack Developer",
  email: `mailto:${SITE.email}`,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Information Technology Una",
  },
  sameAs: SOCIAL_LINKS.map((s) => s.href),
};

export default function Home() {
  return (
    <div className="snap-page min-h-screen w-full bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Work />
        <Skills />
        <GetInTouch />
      </main>
      <ScrollProgressBar />
    </div>
  );
}
