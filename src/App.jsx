import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ShopByCategory from "./components/ShopByCategory";
import OurHeritage from "./components/AboutUs";
import DepthCarousel from "./components/DepthCarousel";
import { motion } from "framer-motion";
import PromiseSection from "./components/PromiseSection";
import TestimonialSection from "./components/TestimonialSection";
import Footer from "./components/Footer";
import ContactForm from "./components/ContactForm";
import FAQSection from "./components/FAQSection";
import AboutUs from "./components/AboutUs";

const items = [
  { image: "/images/banarasi_saree.png", alt: "One" },
  { image: "/images/cotton_saree.png", alt: "Two" },
  { image: "/images/kanjivaram_saree.png", alt: "Three" },
  { image: "/images/designer_saree.png", alt: "Four" },
  { image: "/images/silk.jpeg", alt: "Five" },
];

function App() {
  return (
    <>
      <Header />
      <HeroSection />
      <ShopByCategory />
      <AboutUs />
      <div
        id="timeless_grace"
        style={{ height: "600px", position: "relative" }}
        className="my-20 flex flex-col justify-center items-center"
      >
        <div className="flex items-center gap-3 w-full max-w-[860px] ">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-[#f4c378]"
          ></motion.div>
          <motion.span
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: 0.4,
            }}
            className="text-[#bda47f] text-5xl"
          >
            <img className="w-15" src="/images/lotus_icon.png" />
          </motion.span>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="h-[2px] flex-1 bg-gradient-to-r from-[#f4c378] to-transparent"
          ></motion.div>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="font-dancing text-center text-4xl md:text-6xl lg:text-[72px] text-[#591D20]"
        >
          Timeless Elegance
        </motion.h2>
        <motion.h3
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="font-dancing text-center text-4xl md:text-6xl lg:text-[38px] mt-4 text-[#0f4d4a]"
        >
          In Every Drape
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="font-averia  text-center mt-2 text-lg"
        >
          Grace in every weave, tradition in every detail
        </motion.p>
        <DepthCarousel
          items={items}
          depth={220}
          spread={200}
          tilt={15}
          tiltDirection="right"
          perspective={1400}
          visibleCards={4}
          falloff={0.2}
          blur={6}
          autoplay={false}
          loop
          cardWidth={300}
          cardHeight={380}
          radius={18}
          tint="#05060a"
          duration={700}
          ease="power3.out"
          autoplayDelay={3200}
          showControls
          showIndicators
        />
      </div>
      <PromiseSection />
      <TestimonialSection />
      <FAQSection/>
      <ContactForm />
      <Footer />
    </>
  );
}

export default App;
