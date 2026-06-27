"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Lenis still dispatches native scroll events, so a plain listener is
    // enough here — no need to hook into GSAP for something this simple.
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "bg-brown-950/70 backdrop-blur-md border-b border-beige-400/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <span className="font-display text-lg tracking-tight text-cream-100">
          Bowl&nbsp;Roots
        </span>

        <ul className="hidden items-center gap-9 text-[13px] uppercase tracking-widest2 text-cream-300 md:flex">
          <li className="cursor-pointer transition-colors hover:text-cream-100">
            The Bowl
          </li>
          <li className="cursor-pointer transition-colors hover:text-cream-100">
            Story
          </li>
          <li className="cursor-pointer transition-colors hover:text-cream-100">
            Contact
          </li>
        </ul>

        <button className="rounded-full border border-beige-400/40 px-5 py-2 text-[13px] uppercase tracking-widest2 text-cream-100 transition-colors hover:border-beige-400 hover:bg-beige-400/10">
          Order
        </button>
      </nav>
    </header>
  );
}
