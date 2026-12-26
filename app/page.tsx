import GetInTouch from "./components/GetInTouch";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import ScrollProgressBar from "./components/ScrollProgressBar";
import Skills from "./components/Skills";
import Work from "./components/Work";

export default function Home() {
  return (
    <div className="snap-page min-h-screen w-full bg-background text-foreground">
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
