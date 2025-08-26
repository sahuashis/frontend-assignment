import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

type NavItem = {
  label: string;
  href: string;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur">
      <div className="px-4 flex h-16 items-center justify-between md:justify-around">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <div className="grid h-9 w-full place-items-center rounded-2xl text-white text-3xl">
            LOGO
          </div>
          <span className="sr-only">Logo</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item: NavItem) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xl text-white hover:text-gray-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Button */}
        <div className="hidden md:flex items-center gap-3">
          <button className="flex items-center border gap-1 px-4 py-2 rounded-md text-white text-sm hover:bg-white/10 transition">
            Get Started <ArrowRight size={16} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-white"
          aria-label="Toggle Menu"
          onClick={() => setOpen((prev: boolean) => !prev)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="p-4 flex flex-col gap-3">
            {NAV_ITEMS.map((item: NavItem) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2 text-gray-800 hover:text-black transition"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 flex gap-3">
              <button className="flex-1 px-4 py-2 rounded-md bg-black text-white text-sm">
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
