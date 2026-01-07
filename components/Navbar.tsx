// Sticky navigation bar with responsive menu and Eurodesk-style logo
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Anasayfa", href: "/" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "Ekibimiz", href: "/ekibimiz" },
  { label: "E-Bülten", href: "/e-bulten" },
  { label: "İletişim & Konum", href: "/iletisim" }
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white shadow-md" 
          : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
        {/* Text-based Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black tracking-tight text-eurodesk-blue transition-transform group-hover:scale-105">
                EURO 
              </span>
              <span className="text-2xl font-black tracking-tight text-eurodesk-yellow transition-transform group-hover:scale-105">
                DESK
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-600 ">
                AYDIN
              </span>
              <span className="h-1 w-1 rounded-full bg-eurodesk-yellow"></span>
              <span className="text-xs font-medium text-gray-600">
                Gençlik Bilgi Merkezi
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative"
              >
                <span className={`text-sm font-semibold transition-colors ${
                  isActive 
                    ? "text-eurodesk-blue" 
                    : "text-gray-700 hover:text-eurodesk-blue"
                }`}>
                  {item.label}
                </span>
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-eurodesk-yellow transition-all duration-300 ${
                  isActive 
                    ? "w-full" 
                    : "w-0 group-hover:w-full"
                }`} />
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-eurodesk-blue md:hidden"
          aria-label="Menüyü aç/kapat"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <div className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-6 rounded-full bg-eurodesk-blue transition-all duration-300 ${
                isOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-eurodesk-blue transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-eurodesk-blue transition-all duration-300 ${
                isOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden border-t border-gray-100"
          >
            <div className="bg-white px-6 py-4 space-y-1">
              {navItems.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`block rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-eurodesk-blue text-white"
                        : "text-gray-700 hover:bg-gray-50 hover:text-eurodesk-blue"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

