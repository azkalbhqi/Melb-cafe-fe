"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "MENU", href: "/menu" },
  { name: "FIND US", href: "/find-us" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-[100] flex justify-between items-center px-8 py-6 md:px-16">
      {/* Brand Logo */}
      <Link href="/" className="group flex items-center gap-1">
        <span className="text-xl font-serif italic tracking-tighter text-white">
          MELB
        </span>
        <span className="text-xs group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
          ✈
        </span>
      </Link>

      {/* Navigation Links */}
      <ul className="flex gap-8 md:gap-12 items-center">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link
              href={link.href}
              className="relative text-[10px] md:text-xs font-mono tracking-[0.3em] text-white/70 hover:text-white transition-colors duration-300 group"
            >
              {link.name}
              {/* Hover Underline Animation */}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
          </li>
        ))}
      </ul>
      
      {/* Aesthetic Detail: Flight Status Indicator */}
      <div className="hidden lg:flex items-center gap-2">
        <motion.div 
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"
        />
        <span className="text-[9px] font-mono text-white/40 tracking-widest uppercase">
          Status: Ready for Takeoff
        </span>
      </div>
    </nav>
  );
}