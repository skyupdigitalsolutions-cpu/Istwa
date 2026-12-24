import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const defaultFaqs = [
  {
    id: 1,
    question: "What makes ISTWA sarees special?",
    answer:
      "At ISTWA, every saree celebrates the beauty of Indian heritage and craftsmanship. We bring together timeless designs, beautiful fabrics, and intricate details to make every drape special.",
  },
  {
    id: 2,
    question: "What types of sarees are available at ISTWA?",
    answer:
      "We offer a beautiful selection of sarees inspired by India's rich weaving traditions, featuring elegant designs, intricate details, and styles suited for different occasions.",
  },
  {
    id: 3,
    question: "Do you offer shipping across India?",
    answer:
      "Yes, we aim to make our collections accessible to customers across India. Shipping availability, charges, and estimated delivery details will be shared during the ordering process.",
  },
  {
    id: 4,
    question: "What is your return or exchange policy?",
    answer:
      "We want you to feel confident with every purchase. Please refer to our return and exchange policy for eligibility, conditions, and timelines, or contact our team for assistance.",
  },
  {
    id: 5,
    question: "How can I contact ISTWA for assistance?",
    answer:
      "You can reach us through our contact page, email, or phone. Our team will be happy to assist you with product enquiries, orders, and other questions.",
  },
  {
    id: 6,
    question: "Are your sarees suitable for special occasions?",
    answer:
      "Absolutely! Our collections are thoughtfully curated for weddings, festivals, celebrations, and special moments, as well as elegant everyday styling.",
  },
];

export function FAQSection({
  title = "Frequently Asked Questions",
  faqs = defaultFaqs,
}) {
  const [selected, setSelected] = useState(faqs[1]?.id ?? faqs[0]?.id);

  const activeItem = faqs.find((f) => f.id === selected);

  return (
    <section className="w-full py-10 px-6 md:px-12 lg:px-[120px] bg-[url('/images/faq_banner.png')] bg-no-repeat bg-cover bg-center">
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.3,
          delay: 0.4,
        }}
        className="text-3xl md:text-4xl lg:text-5xl mb-10 text-gray-900 font-dancing"
      >
        {title}
      </motion.h2>

      <div className="relative flex flex-col lg:flex-row gap-6 w-full max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.3,
            delay: 0.4,
          }}
          className=" bg-gray-50/10 rounded-2xl lg:p-4 md:p-6 flex flex-col gap-1 lg:w-[640px]"
        >
          {faqs.map((faq) => {
            const isActive = faq.id === selected;
            return (
              <button
                key={faq.id}
                onClick={() => setSelected(faq.id)}
                className={`w-full flex items-center justify-between font-serif gap-3 px-3 py-4 rounded-xl text-left transition-all group ${
                  isActive ? "bg-white shadow-sm" : "hover:bg-white/60"
                }`}
              >
                <div className="flex font-averia items-start gap-3">
                  {/* Dot */}
                  <span
                    className={`mt-1 flex-shrink-0 w-4 h-4 rounded-full transition-colors ${
                      isActive ? "bg-[#591D20]" : "bg-[#591D20]/60"
                    }`}
                  />
                  <span
                    className={` md:text-[16px] leading-snug transition-colors ${
                      isActive ? "text-gray-900 font-medium" : "text-gray-800"
                    }`}
                  >
                    {faq.question}
                  </span>
                </div>
                <ChevronRight
                  className={`flex-shrink-0 w-4 h-4 transition-colors ${
                    isActive ? "text-teal-700" : "text-gray-400"
                  }`}
                />
              </button>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.3,
            delay: 0.4,
          }}
          className="w-full lg:w-[648px] lg:self-center bg-[#FAFBFF] rounded-2xl p-4 md:p-5"
        >
          {activeItem ? (
            <div>
              <h3 className="text-base md:text-xl font-bold font-averia text-gray-900 mb-4 leading-snug">
                {activeItem.question}
              </h3>
              <p className="text-sm md:text-[16px] font-averia text-gray-800 leading-relaxed">
                {activeItem.answer}
              </p>
            </div>
          ) : (
            <p className="text-gray-400 text-sm">
              Select a question to see the answer.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default FAQSection;
