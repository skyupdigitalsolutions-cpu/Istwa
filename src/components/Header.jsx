import { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  MessageCircle,
  UserRound,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Collections", href: "#categories" },
  { name: "About Us", href: "#about_us" },
  { name: "Timeless Grace", href: "#timeless_grace" },
  { name: "Our Values", href: "#our_values" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="sticky top-0 z-50 w-full bg-[#F7F3E8] shadow-sm"
    >
      <div className="bg-[#0F4D4A] px-4 py-2 text-center font-averia text-xs uppercase tracking-[2px] text-white">
        Rooted in India. Woven for the world.
      </div>

      <nav className="mx-auto flex items-center justify-between gap-4 px-5 py-2 md:px-8 xl:px-12 2xl:px-[80px]">
        <a href="#home" className="flex shrink-0 items-center">
          <img
            src="/images/istwa-logo.png"
            alt="Istwa"
            className="h-[40px] w-[120px] md:h-[52px] md:w-[130px] xl:h-[60px] xl:w-[140px]"
          />
        </a>

        <div className="hidden items-center gap-5 xl:flex 2xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative whitespace-nowrap font-averia text-sm uppercase tracking-wider text-[#4A3528] no-underline transition-colors duration-300 hover:text-[#7A1F2B] after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#7A1F2B] after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-3 md:gap-4">
          <a
            href="/login"
            className="hidden md:hidden items-center gap-2 rounded-full border-2 border-[#7A1F2B] px-3 py-2 font-averia text-sm font-semibold "
          >
            <UserRound size={18} />
            Login / Register
          </a>

          <a
            href="https://wa.me/919972922218"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-[#7A1F2B] px-4 py-2 font-averia text-sm uppercase tracking-wider text-white transition-colors hover:bg-[#0F4D4A] md:flex"
          >
            <MessageCircle size={18} />
            Enquire Now
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#7A1F2B] xl:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#D4A143]/30 bg-[#F7F3E8] px-5 py-4 md:px-8 xl:hidden">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-averia text-sm font-semibold uppercase tracking-wider text-[#4A3528] hover:text-[#7A1F2B]"
              >
                {link.name}
              </a>
            ))}

            <a
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="hidden flex items-center justify-center gap-2 rounded-full border-2 border-[#7A1F2B] px-4 py-2 font-averia text-sm font-semibold text-[#7A1F2B] transition-colors hover:bg-[#7A1F2B] hover:text-[#ffff] md:hidden"
            >
              <UserRound size={18} />
              Login / Register
            </a>

            {/* WhatsApp enquiry button for small screens */}
            <a
              href="https://wa.me/919972922218"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#7A1F2B] px-4 py-2 font-averia text-sm text-white transition-colors hover:bg-[#0F4D4A] md:hidden"
            >
              <MessageCircle size={17} />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      )}
    </motion.header>
  );
}
