import { motion } from "framer-motion";
import { DiamondIcon } from "lucide-react";

export default function PromiseSection() {
  return (
    <div className="flex flex-col justify-center items-center  bg-[url('/images/promise_banner.png')] h-[600px]">
      <div className="flex items-center gap-3 w-full max-w-[860px] ">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="h-px flex-1 bg-[#f3c47f]"
        ></motion.div>
        <motion.span
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.3,
            delay: 0.4,
          }}
          className="text-[#d8ad6c] text-5xl"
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
          className="h-px flex-1 bg-[#f3c47f]"
        ></motion.div>
      </div>
      <h2 className="font-dancing  text-[#591D20] text-4xl lg:text-6xl">
        The ISTWA Promise
      </h2>
      <p className="font-serif text-[#a86705d2] text-2xl mt-2">
        More than sarees, s promise woven into every thread.
      </p>

      <div className="flex items-center gap-1 w-full max-w-[300px] ">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="h-px flex-1 bg-[#f3c47f]"
        ></motion.div>
        <motion.span
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.3,
            delay: 0.4,
          }}
          className="text-[#d8ad6c] text-5xl"
        >
          <DiamondIcon/>
        </motion.span>
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="h-px flex-1 bg-[#f3c47f]"
        ></motion.div>
      </div>

      <div className="flex ">
        <div className="flex flex-col h-[350px] w-[270px]">
          <img src="/images/" alt=""/>
        </div>
      </div>
    </div>
  );
}
