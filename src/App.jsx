import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import About from "./components/About.jsx";
import Trust from "./components/Trust.jsx";
import Work from "./components/Work.jsx";
import MiniBuilds from "./components/MiniBuilds.jsx";
import Services from "./components/Services.jsx";
import Process from "./components/Process.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ivory focus:px-4 focus:py-2 focus:text-sm focus:text-[#17100c]"
      >
        Skip to work
      </a>

      <div className="shell">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Trust />
          <Work />
          <MiniBuilds />
          <Services />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
