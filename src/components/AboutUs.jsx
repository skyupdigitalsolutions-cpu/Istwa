import { motion } from "framer-motion";

export default function AboutUs() {
  return (
    <section
      id="about_us"
      className="relative isolate flex flex-col lg:flex-row min-h-[600px] items-center justify-center gap-12 lg:gap-20 px-4 lg:px-20 py-4 lg:py-16 overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10 bg-[url('/images/our_heritage_banner.png')]
        bg-cover bg-no-repeat bg-center opacity-50"
      ></div>

      <div className="grid grid-cols-1 w-full lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="relative hidden md:hidden lg:block"
        >
          <img
            src="/images/heritage_1.png"
            alt="Traditional Indian artisan weaving a saree"
            className="w-full max-w-[400px] h-[500px] object-cover rounded-t-full"
          />

          <img
            src="/images/heritage_2.png"
            alt="Traditional silk sarees"
            className="absolute w-[180px] lg:w-[220px] h-[250px] object-cover
            rounded-2xl border-4 border-[#faf7f0] lg:right-30 bottom-5"
          />
        </motion.div>
      </div>
      <div className=" w-full lg:w-1/2 text-center">
        <div className="flex items-center gap-3 w-full max-w-[860px] mb-3">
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
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="font-dancing text-[#591D20] text-4xl lg:text-6xl"
        >
          About Us
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="font-dancing text-2xl lg:text-4xl mt-4"
        >
          The Story Behind Every Weave
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.1,
            delay: 0.4,
          }}
          className="mt-6 font-averia text-base lg:text-lg text-[#66554B] text-justify"
        >
          At ISTWA, every saree is more than just a piece of fabric; it is a
          reflection of India's rich cultural heritage, timeless traditions, and
          exceptional craftsmanship. Inspired by the beauty of Indian handlooms
          and the artistry of skilled weavers, we bring together traditional
          weaving techniques and elegant designs to celebrate the essence of
          Indian womanhood. From intricate zari work to exquisite silk weaves,
          every creation carries a story of dedication, passion, and artistry.
          We believe in preserving the beauty of traditional textiles while
          making them timeless for generations to come. Our journey is rooted in
          a simple belief: tradition never goes out of style. Through every
          weave, we aim to keep India's artistic legacy alive and share its
          beauty with the world.
        </motion.p>
        <div className="flex items-center gap-2 w-full max-w-[860px] mt-12">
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
            className="text-[#fec46d] text-5xl"
          >
            <img className="w-5 h-5" src="/images/flower_icon.png" alt="about us" />
          </motion.span>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="h-[2px] flex-1 bg-gradient-to-r from-[#fec46d] to-transparent"
          ></motion.div>
        </div>
      </div>
    </section>
  );
}
