"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { NAV_ITEMS } from "@/lib/constants";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const tickingRef = useRef(false);
  const VISIBILITY_Y_THRESHOLD = 120;

  useEffect(() => {
    const update = (y: number) => {
      setHidden(y > VISIBILITY_Y_THRESHOLD);
    };

    update(window.scrollY);

    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;

      window.requestAnimationFrame(() => {
        update(window.scrollY);
        tickingRef.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="sticky top-0 z-50 section-padding py-4"
      initial={false}
      animate={hidden ? { y: -96, opacity: 0 } : { y: 0, opacity: 1 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <div className="container-max">
        <nav className="glass flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
          <Link href="#hero" className="font-semibold tracking-tight">
            Rajat Jadon
          </Link>

          <ul className="hidden items-center gap-4 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  href={`#${item.id}`}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <ThemeToggle />
        </nav>
      </div>
    </motion.header>
  );
}
