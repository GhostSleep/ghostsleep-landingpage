import React from "react";
import Header from "./components/Header"; // sicherstellen, dass du den neuen Header importierst
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Products from "./components/Products";
import VisualProof from "./components/VisualProof";
import Testimonials from "./components/Testimonials";
import CaseStudy from "./components/CaseStudy";
import Certificates from "./components/Certificates";
import CTA from "./components/CTA";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-background text-text scroll-smooth">
      <Header /> {/* Muss ganz oben bleiben */}
      <main>
        <Hero />
        <Products />
        <Benefits />
        <CaseStudy />
        <VisualProof />
        <Certificates />
        <Testimonials />
        <CTA />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
