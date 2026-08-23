import React, { useEffect } from "react";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Experience from "../sections/Experience";
import Michelin from "../sections/Michelin";
import Resume from "../sections/Resume";
import Contact from "../sections/Contact";
import { logAmplitudeEvent } from "../lib/analytics";

const Home = () => {
  useEffect(() => {
    logAmplitudeEvent("homepage:page:load");
  }, []);

  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Michelin />
      <Resume />
      <Contact />
    </>
  );
};

export default Home;
