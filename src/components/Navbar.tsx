"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import clsx from "clsx";

const navLinks = [
  { name: "ABOUT", href: "#about" },
  { name: "WHAT AWAITS", href: "#what-awaits" },
  { name: "FEAR", href: "#fear" },
  { name: "TESTIMONIAL", href: "#testimonial" },
  { name: "MAP", href: "#map" },
  { name: "FAQ", href: "#faq" },
  { name: "TICKETS", href: "#tickets" },
  { name: "SAFETY", href: "#safety" },
  { name: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Left Links */}
        <div className="hidden lg:flex space-x-8">
          {navLinks.slice(0, 4).map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-orange-500 transition-colors text-sm tracking-widest font-medium"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Logo */}
        <div className="text-orange-600 font-bold text-2xl tracking-tighter uppercase mx-4">
          UMBRA
        </div>

        {/* Right Links */}
        <div className="hidden lg:flex space-x-8">
          {navLinks.slice(4).map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-orange-500 transition-colors text-sm tracking-widest font-medium"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-lg p-6 flex flex-col space-y-4 border-t border-gray-800"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-orange-500 transition-colors text-sm tracking-widest font-medium"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
