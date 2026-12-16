import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Collections", href: "#collections" },
  { name: "Best Sellers", href: "#featured" },
  { name: "Our Story", href: "#story" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F7F3E8] shadow-sm">
      {/* announcement bar */}
      <div className="bg-[#0F4D4A] uppercase px-4 py-2 text-center text-xs tracking-[2px] text-white">
        rooted in india. woven for the world.
      </div>

      <nav className="mx-auto flex max-w-8xl items-center justify-between px-[20px] py-2 lg:py-2 lg:px-[80px]">
        <a href="#home" className="flex items-center ">
          <img
            src="/images/istwa-logo.png"
            className="w-[120px] h-[40px] lg:w-[140px] lg:h-[60px]"
          />
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm  font-semibold uppercase tracking-wider text-[#4A3528] no-underline transition-colors duration-300 hover:text-[#7A1F2B] after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#7A1F2B] after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {link.name}
            </a>
          ))}
        </div>
        <a
          href={`https://wa.me/918431538785`}
          target="_blank"
          className="hidden items-center gap-2 bg-[#7A1F2B] rounded-full px-3 py-2 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#0F4D4A] md:flex"
        >
          <MessageCircle size={18} />
          Enquire Now
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#7A1F2B] md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-[#D4A143]/30 bg-[#F7F3E8] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold uppercase tracking-wider text-[#4A3528] hover:text-[#7A1F2B]"
              >
                {link.name}
              </a>
            ))}

            <a
              href={`https://wa.me/918431538785`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#7A1F2B] rounded-full px-2 py-2 text-md text-white"
            >
              <MessageCircle size={17} />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
