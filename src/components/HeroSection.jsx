import { motion } from "framer-motion";

const fadeUp = (duration, y = 50) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration, delay: 0.4 },
});

const button =
  "flex items-center justify-center border-2 border-[#7A1F2B] p-3 text-center";

export default function HeroSection() {
  return (
    <div
      id="home"
      className="flex flex-col md:flex-row items-center md:gap-6 lg:gap-10 px-[18px] py-8 md:px-[42px] md:py-10 lg:px-[60px] lg:py-0 bg-[url('/images/herosection_banner.png')] bg-cover bg-no-repeat bg-center"
    >
      <div className="flex w-full min-w-0 flex-col items-start justify-center text-left md:flex-1">
        <motion.h1
          {...fadeUp(0.3)}
          className="font-dancing text-[32px] text-[#0f4d4a] md:text-[44px] lg:text-[60px] xl:text-[76px]"
        >
          Rooted in India.
          <br className="hidden md:block" /> Woven for the World.
        </motion.h1>

        <motion.p
          {...fadeUp(0.8)}
          className="mt-3 max-w-[760px] font-averia text-[14px] md:text-[16px] lg:mt-4 lg:text-[18px]"
        >
          Celebrating the timeless beauty of Indian heritage through exquisite
          traditional weaves and exceptional craftsmanship. Every saree tells a
          beautiful story of culture, elegance, grace, and artistry,
          thoughtfully woven with passion and precision.
        </motion.p>
        <motion.div
          {...fadeUp(1.2)}
          className="mt-6 grid w-full max-w-[280px] grid-cols-1 gap-3 md:max-w-[420px] md:grid-cols-2"
        >
          <a
            href="#about_us"
            className={`${button} bg-[#7A1F2B] text-white`}
          >
            Discover Our Story
          </a>
          <a href="#categories" className={button}>
            Discover more
          </a>
        </motion.div>
      </div>

      <motion.div
        {...fadeUp(0.8, 80)}
        className="hidden shrink-0 py-3 lg:py-2 md:block md:w-[38%] lg:w-1/3"
      >
        <img
          src="/images/hero_section.png"
          alt="Elegant saree collection"
          className="ml-auto h-auto w-full max-w-[420px] lg:w-auto lg:max-w-full lg:max-h-[550px]"
        />
      </motion.div>
    </div>
  );
}
