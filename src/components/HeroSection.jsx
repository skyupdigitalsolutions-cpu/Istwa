import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <div className="flex flex-col lg:flex-row px-[16px] py-[16px] lg:py-[0px] lg:px-[80px] items-center bg-[url('/images/herosection_banner.png')] bg-cover bg-no-repeat bg-center">
      <div className="flex flex-col w-full items-start justify-center text-left">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.3,
            delay: 0.4,
          }}
          className="font-lavishly text-[32px] text-[#0f4d4a] lg:text-[76px]"
        >
          Rooted in India.
          <br className="hidden lg:block" /> Woven for the World.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="mt-3 font-serif lg:mt-4 lg:w-[760px]  text-[14px] lg:text-[18px] text-justify"
        >
          Celebrating the timeless beauty of Indian heritage through exquisite
          traditional weaves and exceptional craftsmanship. Every saree tells a
          beautiful story of culture, elegance, grace, and artistry,
          thoughtfully woven with passion and precision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.4,
          }}
          className="flex gap-3 mt-6"
        >
          <a href="#collections" className="bg-[#7A1F2B] text-white p-3">
            Shop the collection
          </a>

          <a href="#story" className="border-2 border-[#7A1F2B] p-3">
            Discover more
          </a>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.5,
          delay: 0.4,
        }}
        className="hidden lg:block w-full lg:w-1/3 py-3"
      >
        <img
          src="/images/hero_section.png"
          alt="Elegant saree collection"
          className="lg:w-[350px] lg:h-[560px]"
        />
      </motion.div>
    </div>
  );
}
