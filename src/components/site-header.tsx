"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { Mark } from "@/components/mark";
import { SITE } from "@/data/site";

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Storage can be blocked; the toggle still works for this page.
  }
}

type NavItem = { href: string; label: string };

export function SiteHeader({ nav }: { nav: readonly NavItem[] }) {
  const pathname = usePathname();

  return (
    <header className="border-b">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 pt-2 sm:flex-nowrap sm:py-2">
        <Link href="/" className="flex items-center gap-3 py-2 font-bold tracking-tight">
          <Mark className="h-6 w-auto" />
          {SITE.name}
        </Link>
        <nav aria-label="Main" className="order-3 -mx-1 w-[calc(100%+0.5rem)] sm:order-none sm:mx-0 sm:ml-auto sm:w-auto">
          <ul className="flex justify-between max-sm:text-base sm:gap-2">
            {nav.map((n) => {
              const current = pathname.startsWith(n.href);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={current ? "page" : undefined}
                    className="block px-1 py-2.5 sm:px-3 decoration-primary decoration-2 underline-offset-[0.4em] hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline"
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a
                href={SITE.resumeUrl}
                className="block px-1 py-2.5 sm:px-3 decoration-primary decoration-2 underline-offset-[0.4em] hover:underline"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Switch between light and dark"
          className="-mr-3 grid size-11 cursor-pointer place-items-center text-muted-foreground hover:text-foreground"
        >
          <Moon className="size-5 dark:hidden" />
          <Sun className="hidden size-5 dark:block" />
        </button>
      </div>
    </header>
  );
}
