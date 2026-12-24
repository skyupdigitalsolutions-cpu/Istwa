import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const categories = [
  { name: "Silk Sarees", image: "/images/silk.jpeg" },
  { name: "Banarasi Sarees", image: "/images/banarasi_saree.png" },
  { name: "Cotton Sarees", image: "/images/cotton_saree.png" },
  { name: "Kanjivaram Sarees", image: "/images/kanjivaram_saree.png" },
  { name: "Designer Sarees", image: "/images/designer_saree.png" },
];

const reveal = (from, duration, delay = 0.4) => ({
  initial: { opacity: 0, ...from },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true },
  transition: { duration, delay },
});

export default function ShopByCategory() {
  const [selectCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    if (selectCategory) {
      console.log("Selected Category:", selectCategory);
    }
  }, [selectCategory]);

  return (
    <section id="categories" className="w-full overflow-hidden bg-[#faf7f0] py-10 md:py-12">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-10">
        <div className="flex flex-col items-center text-center mb-8 md:mb-12">
          <div className="flex items-center gap-3 md:gap-5 w-full max-w-[860px] mb-3">
            <motion.div
              {...reveal({ x: -100 }, 0.5, 0.2)}
              className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-[#f4c378]"
            />
            <motion.span {...reveal({ y: 60 }, 0.4)}>
              <img className="w-12 md:w-15" src="/images/woman.png" alt="" />
            </motion.span>
            <motion.div
              {...reveal({ x: 100 }, 0.5, 0.2)}
              className="h-[2px] flex-1 bg-gradient-to-r from-[#f4c378] to-transparent"
            />
          </div>

          <motion.h2
            {...reveal({ y: 50 }, 0.5)}
            className="font-dancing text-4xl md:text-6xl lg:text-[72px] text-[#0f4d4a]"
          >
            Shop by Category
          </motion.h2>

          <motion.p
            {...reveal({ y: 50 }, 0.8)}
            className="mt-3 md:mt-4 font-dancing text-lg md:text-2xl text-[#524842]"
          >
            Explore our timeless collections, crafted for every occasion.
          </motion.p>
        </div>

        {/* Cards: 2 per row on mobile, 3 on tablet, 5 on desktop */}
        <div className="grid grid-cols-2 gap-3 md:flex md:flex-wrap md:justify-center md:gap-5 lg:flex-nowrap lg:gap-4 xl:gap-5">
          {categories.map((category) => (
            <motion.div
              key={category.name}
              {...reveal({ y: 80 }, 0.8)}
              className="flex min-w-0 flex-col last:col-span-2 last:w-[calc(50%-0.375rem)] last:justify-self-center overflow-hidden rounded-2xl border border-[#e9dfd1] md:w-[calc((100%-2.5rem)/3)] md:last:w-[calc((100%-2.5rem)/3)] lg:w-auto lg:last:w-auto lg:flex-1"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="flex flex-1 flex-col items-center justify-between bg-[#fbf2e8] px-2 py-3 text-center">
                <h3 className="font-serif text-base md:text-xl lg:text-lg xl:text-xl text-[#542326]">
                  {category.name}
                </h3>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedCategory(category.name);
                  }}
                  className="group inline-block mt-2 font-serif text-base md:text-lg text-[#542326]"
                >
                  <span className="hidden flex items-center gap-2">
                    <span className="relative font-averia after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#7A1F2B] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                      Shop Now
                    </span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex hidden items-center justify-center gap-5 lg:gap-10 mt-10 md:mt-14">
          <div className="hidden md:block h-px flex-1 bg-[#bda47f]" />
          <a
            href="#collections"
            className="flex items-center gap-3 lg:gap-5 rounded-full bg-[#70252b] px-6 md:px-8 lg:px-9 py-2 lg:py-3 font-serif text-base md:text-lg lg:text-2xl text-white transition duration-300 hover:bg-[#541b20]"
          >
            Explore All Categories
            <ArrowRight className="shrink-0" />
          </a>
          <div className="hidden md:block h-px flex-1 bg-[#bda47f]" />
        </div>
      </div>
    </section>
  );
}