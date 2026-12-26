import Contact from "./Contact";
import { motion } from "framer-motion";

const reveal = (from, duration, delay = 0.4) => ({
  initial: { opacity: 0, ...from },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true },
  transition: { duration, delay },
});

const details = [
  { icon: "bi-telephone-fill", title: "Call Us", lines: ["+919876543210", "+919876543210"] },
  { icon: "bi-envelope-fill", title: "Email Us", lines: ["contact@istwa.in", "We reply within 24 hours"] },
  { icon: "bi-geo-alt-fill", title: "Visit Us", lines: ["120 heritage street,", "Bengaluru, KA, 560049"] },
];

const social = "shrink-0 self-start bg-[#f0c0c2]/50 text-xl px-[10px] py-[6px] rounded-full";

export default function ContactForm() {
  return (
    <div
      id="contact"
      className="overflow-hidden bg-[url('/images/contact_banner.png')] bg-no-repeat bg-cover bg-center py-8 lg:py-0 lg:pb-8 lg:min-h-[650px]"
    >
      <div className="flex flex-col justify-center items-center">
        <div className="flex items-center gap-2 my-3 w-full max-w-[500px] px-4">
          <motion.div
            {...reveal({ x: -100 }, 0.5)}
            className="flex-1 h-[2px] bg-gradient-to-r from-transparent to-[#cd7f0b]"
          />
          <motion.span
            {...reveal({ y: 80 }, 0.7)}
            className="uppercase text-sm font-semibold text-[#cd7f0b]"
          >
            Get in touch
          </motion.span>
          <motion.div
            {...reveal({ x: 100 }, 0.5)}
            className="flex-1 h-[2px] bg-gradient-to-r from-[#cd7f0b] to-transparent"
          />
        </div>

        <motion.h2
          {...reveal({ y: 80 }, 0.8)}
          className="font-dancing text-4xl md:text-6xl lg:text-7xl text-[#591D20] text-center"
        >
          Contact Us
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.3fr)_minmax(0,1.15fr)] gap-8 lg:gap-6 px-5 lg:px-12 mt-8 items-center">
        <div className="flex justify-center gap-5 md:gap-8 lg:justify-start lg:gap-5 xl:mx-10">
          <motion.div {...reveal({ y: 80 }, 0.8, 0.3)} className="hidden shrink-0 md:block">
            <img
              src="/images/contact-1.png"
              alt=""
              className="w-[200px] h-[350px] lg:w-[150px] xl:w-[200px] object-cover rounded-t-full border-2 border-[#591D20] p-2"
            />
          </motion.div>

          <div className="flex min-w-0 flex-col gap-4 md:mt-5">
            {details.map((item, index) => (
              <motion.div
                key={item.title}
                {...reveal({ y: 80 }, 0.5 + index * 0.1, 0.3)}
                className="flex gap-2"
              >
                <div className={`bi ${item.icon} shrink-0 self-start bg-[#f0c0c2]/50 text-xl px-[14px] py-[10px] rounded-full`} />
                <dl className="min-w-0 break-words font-averia">
                  <dt className="text-xl text-[#591D20]">{item.title}</dt>
                  {item.lines.map((line, i) => (
                    <dd key={i}>{line}</dd>
                  ))}
                </dl>
              </motion.div>
            ))}

            <motion.div {...reveal({ y: 80 }, 0.9, 0.3)} className="flex gap-3">
              <a
                href="https://www.instagram.com/istwa.sarees/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={`bi bi-instagram ${social}`}
              />
              <a
                href="https://www.facebook.com/profile.php?id=61597882972892"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className={`bi bi-facebook ${social}`}
              />
              <a
                href="https://www.youtube.com/@IstwaSarees"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className={`bi bi-youtube ${social}`}
              />
            </motion.div>
          </div>
        </div>

        {/* Center lines: large screens only */}
        <div className="hidden lg:flex flex-col items-center">
          <motion.div
            {...reveal({ y: -80 }, 0.6)}
            className="w-[2px] h-[180px] bg-gradient-to-b from-transparent to-[#cd7f0b]"
          />
          <span className="bi bi-diamond-fill text-[#591D20] text-sm" />
          <motion.div
            {...reveal({ y: 80 }, 0.6)}
            className="w-[2px] h-[180px] bg-gradient-to-b from-[#cd7f0b] to-transparent"
          />
        </div>

        <motion.div {...reveal({ y: 80 }, 0.8)} className="w-full min-w-0">
          <Contact />
        </motion.div>
      </div>
    </div>
  );
}