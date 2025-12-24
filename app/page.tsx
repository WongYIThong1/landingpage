import { Header } from "./components/Header";
import { BackgroundBlobs } from "./components/layout/BackgroundBlobs";
import { Hero } from "./components/sections/Hero";
import { Features } from "./components/sections/Features";
import { Workflow } from "./components/sections/Workflow";
import { Showcase } from "./components/sections/Showcase";
import { Pricing } from "./components/sections/Pricing";
import { FAQ } from "./components/sections/FAQ";

export default function Home() {
  return (
    <main className="relative min-h-screen scroll-smooth no-scrollbar">
      <Header />
      <BackgroundBlobs />
      <Hero />
      <Features />
      <Workflow />
      <Showcase />
      <Pricing />
      <FAQ />
    </main>
  );
}
