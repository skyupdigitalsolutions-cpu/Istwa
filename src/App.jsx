import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ShopByCategory from "./components/ShopByCategory";
import OurHeritage from "./components/OurHeritage";
import DepthCarousel from "./components/DepthCarousel";
import { motion } from "framer-motion";

const items = [
  { image: "https://picsum.photos/seed/a/800/1000", alt: "One" },
  { image: "https://picsum.photos/seed/b/800/1000", alt: "Two" },
  { image: "https://picsum.photos/seed/c/800/1000", alt: "Three" },
  { image: "https://picsum.photos/seed/d/800/1000", alt: "Four" },
  { image: "https://picsum.photos/seed/e/800/1000", alt: "Five" },
];

function App() {
  return (
    <>
      <Header />
      <HeroSection />
      <ShopByCategory />
      <OurHeritage />

      <div style={{ height: "500px", position: "relative" }} className="my-20 flex flex-col justify-center items-center">
        <div className="flex items-center gap-3 w-full max-w-[860px] ">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="h-px flex-1 bg-[#f5ca88]"
          ></motion.div>
          <motion.span
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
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
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="h-px flex-1 bg-[#f7cc8cd2]"
          ></motion.div>
        </div>

        <h2 className="font-lavishly text-center text-4xl md:text-6xl lg:text-[72px] text-[#591D20]">
          Timeless Elegance
        </h2>
        <h3 className="font-dancing text-center text-4xl md:text-6xl lg:text-[38px] mt-4 text-[#0f4d4a]">
          In Every Drape
        </h3>
        <p className="font-serif text-center mt-2 text-lg">
          Grace in every weave, tradition in every detail
        </p>
        <DepthCarousel
          items={items}
          depth={220}
          spread={90}
          tilt={22}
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
          className="mt-5"
        />
      </div>
    </>
  );
}

export default App;
