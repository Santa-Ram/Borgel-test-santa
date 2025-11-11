import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import ContactButton from "./contactButton.tsx";
import Navbarscroll from "./navscroll.tsx";
import HeroSectionRef from "./reference.tsx";
import Footer from "./footer.tsx";
import Objectif from "./objectif.tsx";
import Objectiff from "./card-object.tsx";
import { BrowserRouter } from "react-router-dom";
import Testimonials from "./avis-client.tsx";
import HeroSliderref from "./referen-slide.tsx";
import SectionAnnonce from "./section-annonce.tsx";

import Contact from "./contact-sombre.tsx";
import SectionBlog from "./section-article.tsx";
import MarinaSect from "./suite-slite.tsx";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Navbarscroll />
      <ContactButton />
      <HeroSliderref />
      <MarinaSect />
      <SectionAnnonce />
      {/* <HeroSectionRef /> */}
      {/* <HeroSlider /> */}
      {/* <Objectif /> */}
      <Objectiff />
      <Testimonials />
      {/* <TestimonialsDeux /> */}
      
      <SectionBlog />
      <Contact />
      <Footer />
    </BrowserRouter>
  </StrictMode>
);
