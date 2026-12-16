import { ArrowRight, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ShopByCategory() {
  return (
    <section className="w-full bg-[#faf7f0] py-16 lg:py-12">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-10">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex items-center gap-5 w-full max-w-[860px] mb-3">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.4,
              }}
              className="h-px flex-1 bg-[#bda47f]"
            ></motion.div>
            <motion.span
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.4,
              }}
              className="text-[#c6a16b] text-5xl"
            >
              <img className="w-15" src="/images/woman.png" />
            </motion.span>
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.4,
              }}
              className="h-px flex-1 bg-[#bda47f]"
            ></motion.div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.4,
            }}
            className="font-lavishly text-4xl md:text-6xl lg:text-[72px] text-[#0f4d4a]"
          >
            Shop by Category
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="mt-4 font-dancing text-base md:text-2xl text-[#74635a]"
          >
            Explore our timeless collections, crafted for every occasion.
          </motion.p>
        </div>

        {/* Category Cards */}
        <div className="flex gap-5">
          {/* Card 1 */}
          <div className="flex-none w-[260px] lg:flex-1 overflow-hidden rounded-2xl border border-[#e9dfd1]">
            <img
              src="/images/silk.jpeg"
              className="w-full h-[280px] object-cover"
            />
            <div className="bg-[#fbf2e8] text-center py-3">
              <h3 className="font-dancing text-2xl text-[#542326]">
                Silk Sarees
              </h3>
              <a
                href="#"
                className="inline-block mt-2 font-dancing text-lg text-[#542326]"
              >
                <span className="flex items-center gap-2">
                  Shop Now <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex-none w-[260px] lg:flex-1 overflow-hidden rounded-2xl border border-[#e9dfd1]">
            <img
              src="/images/banarasi_saree.png"
              className="w-full h-[280px] object-cover"
            />
            <div className="bg-[#fbf2e8] text-center py-3">
              <h3 className="font-dancing text-2xl text-[#542326]">
                Banarasi Sarees
              </h3>
              <a
                href="#"
                className="inline-block mt-2 font-dancing text-lg text-[#542326]"
              >
                <span className="flex items-center gap-2">
                  Shop Now <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex-none w-[260px] lg:flex-1 overflow-hidden rounded-2xl border border-[#e9dfd1]">
            <img
              src="/images/kanjivaram_saree.png"
              className="w-full h-[280px] object-cover"
            />
            <div className="bg-[#fbf2e8] text-center py-3">
              <h3 className="font-dancing text-2xl text-[#542326]">
                Kanjivaram Sarees
              </h3>
              <a
                href="#"
                className="inline-block mt-2 font-dancing text-lg text-[#542326]"
              >
                <span className="flex items-center gap-2">
                  Shop Now <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Card 4 */}
          <div className="flex-none w-[260px] lg:flex-1 overflow-hidden rounded-2xl border border-[#e9dfd1]">
            <img
              src="/images/cotton_saree.png"
              className="w-full h-[280px] object-cover"
            />
            <div className="bg-[#fbf2e8] text-center py-3">
              <h3 className="font-dancing text-2xl text-[#542326]">
                Cotton Sarees
              </h3>
              <a
                href="#"
                className="inline-block mt-2 font-dancing text-lg text-[#542326]"
              >
                <span className="flex items-center gap-2">
                  Shop Now <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Card 5 */}
          <div className="flex-none w-[260px] lg:flex-1 overflow-hidden rounded-2xl border border-[#e9dfd1]">
            <img
              src="/images/designer_saree.png"
              className="w-full h-[280px] object-cover"
            />
            <div className="bg-[#fbf2e8] text-center py-3">
              <h3 className="font-dancing text-2xl text-[#542326]">
                Designer Sarees
              </h3>
              <a
                href="#"
                className="inline-block mt-2 font-dancing text-lg text-[#542326]"
              >
                <span className="flex items-center  gap-2">
                  Shop Now <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-5 lg:gap-10 mt-14">
          <div className="hidden sm:block h-px flex-1 bg-[#bda47f]"></div>
          <a
            href="#collections"
            className="flex-none flex items-center gap-5 bg-[#70252b] text-white
            rounded-full px-8 lg:px-9 py-[8px] lg:py-[12px] font-serif text-lg lg:text-2xl
            hover:bg-[#541b20] transition duration-300"
          >
            Explore All Categories
            <span>
              <ArrowRight />
            </span>
          </a>
          <div className="hidden sm:block h-px flex-1 bg-[#bda47f]"></div>
        </div>
      </div>
    </section>
  );
}
