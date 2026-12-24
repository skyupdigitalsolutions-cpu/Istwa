import { motion } from "framer-motion";

const promises = [
  { title: "Authentic Weaves", text: "Celebrating India's traditional textile heritage" },
  { title: "Artisan Craftmanship", text: "Celebrating India's traditional textile heritage" },
  { title: "Timeless Quality", text: "Celebrating India's traditional textile heritage" },
  { title: "Cultural Legacy", text: "Keeping India's weaving traditions alive." },
];

const reveal = (from, duration, delay = 0.4) => ({
  initial: { opacity: 0, ...from },
  whileInView: { opacity: 1, x: 0, y: 0 },
  transition: { duration, delay },
});

export default function PromiseSection() {
  return (
    <div
      id="our_values"
      className="flex flex-col justify-center items-center lg:pb-20 bg-[url('/images/promise_banner.png')] h-[700px] max-lg:h-auto max-lg:overflow-hidden max-lg:bg-cover max-lg:bg-center max-lg:px-5 max-lg:py-8"
    >
      <div className="flex items-center gap-3 w-full max-w-[700px]">
        <motion.div
          {...reveal({ x: -100 }, 0.8)}
          className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#f3c47f] to-[#f3c47f]"
        />
        <motion.span {...reveal({ y: 50 }, 0.3)}>
          <img className="w-15 max-lg:w-11" src="/images/lotus_icon.png" alt="" />
        </motion.span>
        <motion.div
          {...reveal({ x: 100 }, 0.8)}
          className="h-[2px] flex-1 bg-gradient-to-r from-[#f3c47f] via-[#f3c47f] to-transparent"
        />
      </div>

      <motion.h2
        {...reveal({ y: 100 }, 0.8)}
        className="font-dancing text-[#591D20] text-4xl lg:text-6xl max-lg:text-center"
      >
        The ISTWA Promise
      </motion.h2>

      <motion.p
        {...reveal({ y: 100 }, 0.8)}
        className="font-serif text-[#a86705d2] text-2xl mt-2 max-lg:max-w-[320px] max-lg:text-center max-lg:text-lg"
      >
        More than sarees, s promise woven into every thread.
      </motion.p>

      <div className="flex items-center gap-2 w-full max-w-[400px] max-lg:mt-2">
        <motion.div
          {...reveal({ x: -100 }, 0.8)}
          className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-[#cd7f0b]/60"
        />
        <motion.span {...reveal({ y: 50 }, 0.3)} className="text-[#cd7f0b] text-5xl">
          <span>
            <img src="/images/flower_icon.png" className="w-5 h-5" alt="" />
          </span>
        </motion.span>
        <motion.div
          {...reveal({ x: 100 }, 0.8)}
          className="h-[2px] flex-1 bg-gradient-to-r from-[#cd7f0b]/60 to-transparent"
        />
      </div>

      <motion.div
        {...reveal({ y: 100 }, 1, 0.3)}
        className="flex mt-4 gap-3 max-lg:grid max-lg:w-full max-lg:max-w-[420px] max-lg:grid-cols-1 max-lg:gap-3 md:max-lg:max-w-[720px] md:max-lg:grid-cols-2"
      >
        {promises.map((item) => (
          <div
            key={item.title}
            className="flex flex-col h-[350px] w-[240px] bg-[#fadaaa]/50 px-2 shadow-xl border-1 border-amber-500 rounded-t-[120px] rounded-b-xl justify-center items-center overflow-hidden max-lg:h-auto max-lg:w-full max-lg:flex-row max-lg:justify-start max-lg:gap-3 max-lg:rounded-t-3xl max-lg:rounded-b-3xl max-lg:bg-[#fff8ec]/90 max-lg:p-3 max-lg:shadow-md"
          >
            <img
              src="/images/heritage_2.png"
              alt=""
              className="w-[180px] h-[180px] rounded-full object-cover max-lg:h-20 max-lg:w-20 max-lg:shrink-0"
            />
            <div className="mt-4 max-lg:mt-0 max-lg:min-w-0">
              <h4 className="font-serif text-[22px] text-center max-lg:text-left max-lg:text-base">
                {item.title}
              </h4>
              <p className="text-[16px] text-center pt-2 font-averia max-lg:pt-1 max-lg:text-left max-lg:text-[13px]">
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}