import React from "react";

import Herosection, {
  HeroContent,
} from "../../components/herosection/Herosection";

import Events from "../../components/Events/Events";
import About from "../../components/About/About";
import Ourcampus from "../../components/Ourcampus/Ourcampus";
// import Footer from "../../components/Footer/Footer";

import "./home.css";
// import Footer from "../../components/footer/Footer";

const Home = () => {
  return (
    <main className="tcasw-home">
      {/* FIXED HERO VIDEO */}
      <div className="tcasw-home-hero">
        <Herosection />
      </div>

      {/* HERO CONTENT ABOVE EVENTS */}
      <HeroContent />

      {/* HERO HEIGHT SPACER */}
      <div
        className="tcasw-home-hero-spacer"
        aria-hidden="true"
      />

      {/* EVENTS */}
      <section
        className="tcasw-home-events"
        aria-label="College notices and events"
      >
        <Events />
      </section>

      {/* ABOUT */}
      <section className="tcasw-home-about">
        <About />
      </section>

      {/* CAMPUS */}
      <section className="tcasw-home-campus">
        <Ourcampus />
      </section>

      {/* FROSTED GLASS FOOTER — HERO VIDEO SHOWS THROUGH */}
      <section className="tcasw-home-footer" aria-label="College footer">
        {/* <Footer/> */}
      </section>
    </main>
  );
};

export default Home;
