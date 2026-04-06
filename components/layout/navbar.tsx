import Link from "next/link";

import { NAV_ITEMS } from "@/lib/constants";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 section-padding py-4">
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
    </header>
  );
}
