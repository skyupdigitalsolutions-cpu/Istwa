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

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 lg:py-2 lg:px-8">
        <a href="#home" className="flex items-center ">
          <img src="/images/istwa-logo.png" className="w-[120px] h-[40px] lg:w-[140px] lg:h-[60px]" />
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-wider text-[#4A3528] transition-colors hover:text-[#7A1F2B] text-decoration-none"
            >
              {link.name}
            </a>
          ))}
        </div>
        <a
          href={`https://wa.me/918431538785`}
          target="_blank"
          className="hidden items-center gap-2 bg-[#7A1F2B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#0F4D4A] md:flex text-decoration-none"
        >
          <MessageCircle size={16} />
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
        <div className="border-t border-[#D4A143]/30 bg-[#F7F3E8] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">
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
              className="flex items-center justify-center gap-2 bg-[#7A1F2B] px-5 py-3 text-sm text-white"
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
