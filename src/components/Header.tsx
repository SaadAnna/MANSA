"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import Container from "./Container";
import Button from "./Button";

const navLinks = [
  {
    title: "الرئيسية",
    href: "#",
  },
  {
    title: "المميزات",
    href: "#features",
  },
  {
    title: "الخدمات",
    href: "#services",
  },
  {
    title: "الأسعار",
    href: "#pricing",
  },
  {
    title: "تواصل معنا",
    href: "#contact",
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-5">
      <Container>
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold">
              منصة
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="text-sm text-zinc-300 transition hover:text-white"
                >
                  {link.title}
                </Link>
              ))}
            </nav>

            {/* Desktop Button */}
            <div className="hidden md:block">
              <Button>ابدأ الآن</Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden border-t border-white/10 md:hidden"
              >
                <div className="flex flex-col gap-2 p-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.title}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-zinc-300 transition hover:bg-white/5 hover:text-white"
                    >
                      {link.title}
                    </Link>
                  ))}

                  <div className="mt-4">
                    <Button>ابدأ الآن</Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </header>
  );
}