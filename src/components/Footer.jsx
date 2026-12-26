import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: 0.5,
      }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-20 bg-[#320d0f] px-10 lg:px-22 py-10 text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.6,
          delay: 0.4,
        }}
        className="flex flex-col w-full min-w-0 max-w-[350px]"
      >
        <span className="uppercase font-serif text-2xl font-regular">
          istwa
        </span>
        <span className="font-serif text-gray-300">
          Rooted In India. Woven For The World
        </span>
        <span className="text-sm mt-4 font-averia text-gray-300">
          Curating the finest handcrafted sarees from<br/> master weavers across
          India since 2010.
        </span>
        <div className="flex gap-2 mt-3 items-center">
          <a href="https://www.facebook.com/profile.php?id=61597882972892" target="_blank">
            <img src="/images/facebook.png" className="w-8 h-8" />
          </a>
          <a href="https://www.instagram.com/istwa.sarees/" target="_blank">
            <img src="/images/instagram.png" className="w-9 h-9" />
          </a>
          <a href="https://www.youtube.com/@IstwaSarees" target="_blank">
            <img src="/images/youtube.png" className="w-8 h-8" />
          </a>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.6,
          delay: 0.4,
        }}
      >
        <dl className="font-averia">
          <dt className="mb-3">Collections</dt>
          <dd className="text-gray-300">Silk Sarees</dd>
          <dd className="py-2 text-gray-300">Cotton Sarees</dd>
          <dd className="text-gray-300">Banarasi Sarees</dd>
          <dd className="py-2 text-gray-300">Kanjivaram Sarees</dd>
          <dd className="py-2 text-gray-300">Designer Sarees</dd>
        </dl>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.6,
          delay: 0.4,
        }}
      >
        <dl className="font-averia">
          <dt className="mb-3">Customer Care</dt>
          <dd className="text-gray-300">My Orders</dd>
          <dd className="py-2 text-gray-300">My Profile</dd>
          <dd className="text-gray-300">Wishlist</dd>
          <dd className="py-2 text-gray-300">Shopping Cart</dd>
          {/* <dd className="py-2 text-gray-300">Login / Register</dd> */}
        </dl>
      </motion.div>
      <motion.div className="font-averia min-w-0"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.6,
          delay: 0.4,
        }}
      >
        <h3 className="font-semibold">Stay Updated</h3>
        <p className="text-sm text-gray-300 mt-3">
          Get exclusive offers and new collection alerts in your inbox.
        </p>
        <div className="flex flex-wrap gap-2 items-center mt-3">
          <input
            type="text"
            className="border-2 border-gray-400 py-2 px-2 flex-1 basis-[130px] min-w-0 max-w-[180px]"
            placeholder="Your email"
          />

          <button className="bg-red-800 text-white py-2 px-3 whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}