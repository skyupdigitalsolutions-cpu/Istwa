import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Maltesh G",
    initial: "M",
    review:
      "Absolutely stunning sarees! The quality and craftsmanship are beyond words. Highly recommended!",
  },
  {
    name: "Priya Mehta",
    initial: "P",
    review:
      "Beautiful collection and amazing quality. The saree was exactly as shown and delivery was excellent.",
  },
  {
    name: "Ananya Sharma",
    initial: "A",
    review:
      "I loved the traditional designs and beautiful finishing. A wonderful shopping experience!",
  },
  {
    name: "Sneha R",
    initial: "S",
    review:
      "The fabric quality is exceptional. The saree looks elegant and the craftsmanship is truly beautiful.",
  },
  {
    name: "Kavya M",
    initial: "K",
    review:
      "A gorgeous collection of sarees. The detailing and traditional touch make every piece special.",
  },
];

// Full class names so Tailwind can detect them: 1 card, then 2, then 3
const cardVisibility = ["flex", "hidden md:flex", "hidden lg:flex"];

const reveal = (from, duration) => ({
  initial: { opacity: 0, ...from },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true },
  transition: { duration, delay: 0.4 },
});

const arrowClass =
  "absolute top-1/2 -translate-y-1/2 z-10 border border-[#cd7f0b] rounded-full p-1.5 md:p-2 text-[#591D20] hover:bg-[#591D20] hover:text-white transition";

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const visibleReviews = [0, 1, 2].map(
    (offset) => reviews[(activeIndex + offset) % reviews.length],
  );

  return (
    <section className="lg:min-h-[600px] w-full flex flex-col justify-center items-center py-10 md:py-12 overflow-hidden">
      <div className="flex items-center gap-2 my-3 w-full max-w-[800px] px-4">
        <motion.div
          {...reveal({ x: -100 }, 0.8)}
          className="flex-1 h-[2px] bg-gradient-to-r from-transparent to-[#cd7f0b]"
        />
        <motion.span
          {...reveal({ y: 50 }, 0.3)}
          className="uppercase font-averia font-semibold text-[#cd7f0b]"
        >
          Customer Reviews
        </motion.span>
        <motion.div
          {...reveal({ x: 100 }, 0.8)}
          className="flex-1 h-[2px] bg-gradient-to-r from-[#cd7f0b] to-transparent"
        />
      </div>

      <motion.h2
        {...reveal({ y: 80 }, 0.7)}
        className="font-dancing text-4xl md:text-6xl lg:text-7xl text-[#591D20] text-center px-4"
      >
        Stories Woven with Love
      </motion.h2>

      <motion.span
        {...reveal({ y: 80 }, 0.7)}
        className="text-[#cd7f0b] text-2xl my-2 md:text-4xl font-dancing font-semibold text-center px-4"
      >
        What Our Customers Say
      </motion.span>

      <div className="flex items-center gap-2 mt-2 w-full max-w-[200px]">
        <motion.div
          {...reveal({ x: -100 }, 0.8)}
          className="flex-1 h-[2px] bg-gradient-to-r from-transparent to-[#cd7f0b]"
        />
        <motion.span {...reveal({ y: 50 }, 0.8)}>
          <img src="/images/flower_icon.png" className="w-5 h-5" alt="" />
        </motion.span>
        <motion.div
          {...reveal({ x: 100 }, 0.8)}
          className="flex-1 h-[2px] bg-gradient-to-r from-[#cd7f0b] to-transparent"
        />
      </div>

      <div className="relative w-full max-w-[1250px] mt-8 px-12 md:mt-10 md:px-14">
        <button
          onClick={prevSlide}
          className={`${arrowClass} left-1`}
          aria-label="Previous reviews"
        >
          <ChevronLeft size={24} />
        </button>

        <motion.div {...reveal({ y: 70 }, 0.8)} className="overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {visibleReviews.map((review, index) => (
                <div
                  key={review.name}
                  className={`${cardVisibility[index]} w-full min-w-0 xl:w-[360px] min-h-[250px] flex-col rounded-3xl border-2 border-gray-300 py-4`}
                >
                  <div className="flex flex-wrap  gap-3 px-2 xl:flex-nowrap">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-white bg-orange-600 text-xl font-bold text-white">
                      {review.initial}
                    </span>

                    <span className="flex flex-col">
                      <span className="font-bold text-lg lg:text-xl">
                        {review.name}
                      </span>
                      <span className="flex items-center text-xs lg:text-sm font-semibold text-gray-500">
                        <img
                          src="/images/google.png"
                          className="w-5 h-5"
                          alt="Google"
                        />
                        &nbsp;Google reviews 5.0
                      </span>
                    </span>

                    <span className="flex w-full justify-center gap-1 text-[#f9af40] xl:ml-auto xl:w-auto">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <i key={i} className="bi bi-star-fill"></i>
                      ))}
                    </span>
                  </div>

                  <p className="mt-4 px-4 text-center font-semibold text-gray-600/80 lg:text-justify">
                    {review.review}
                  </p>

                  <div className="mt-auto">
                    <span className="mt-4 flex items-center justify-center px-4 text-sm font-semibold text-gray-500 lg:justify-start">
                      <img
                        src="/images/google.png"
                        className="w-5 h-5"
                        alt=""
                      />
                      &nbsp;Posted on Google
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <button
          onClick={nextSlide}
          className={`${arrowClass} right-1`}
          aria-label="Next reviews"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="flex items-center justify-center gap-3 mt-8">
        {reviews.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > activeIndex ? 1 : -1);
              setActiveIndex(index);
            }}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-9 bg-[#591D20]"
                : "w-2.5 bg-[#cd7f0b]/40 hover:bg-[#cd7f0b]"
            }`}
            aria-label={`Go to review ${index + 1}`}
            aria-current={activeIndex === index ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
