import LandingMotion from "./views/LandingMotion";
import Header from "./views/Header";
import Hero from "./views/Hero";
import Standards from "./views/Standards";
import Problems from "./views/Problems";
import Chain from "./views/Chain";
import Features from "./views/Features";
import Security from "./views/Security";
import Frameworks from "./views/Frameworks";
import CallToAction from "./views/CallToAction";
import Footer from "./views/Footer";
export default function Home() {
  return (
    <main data-screen="home">
      <LandingMotion />
      <header id="header" style={{ height: 72 }}>
        <Header />
      </header>
      <section id="hero" style={{ height: 1020 }}>
        <Hero />
      </section>
      <section id="standards" style={{ height: 158 }}>
        <Standards />
      </section>
      <section id="problems" style={{ height: 751.812 }}>
        <Problems />
      </section>
      <section id="chain" style={{ height: 795.875 }}>
        <Chain />
      </section>
      <section id="features" style={{ height: 903.812 }}>
        <Features />
      </section>
      <section id="security" style={{ height: 490.3125 }}>
        <Security />
      </section>
      <section id="frameworks" style={{ height: 609 }}>
        <Frameworks />
      </section>
      <section id="calltoaction" style={{ height: 441.53125 }}>
        <CallToAction />
      </section>
      <footer id="footer" style={{ height: 262.781 }}>
        <Footer />
      </footer>
    </main>
  );
}
