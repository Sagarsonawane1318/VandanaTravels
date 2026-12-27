"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { whatsappLinkProps } from "@/components/ui/WhatsAppButton";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { navigation } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

const sectionIds = navigation.map((item) => item.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = useActiveSection(sectionIds);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 40));

  const highlighted = hovered ?? active;

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-5">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-[1200px] items-center justify-between rounded-full border pr-2 pl-5 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500",
          scrolled ? "border-line bg-card/94 shadow-[0_18px_44px_-26px_rgb(16_58_130/0.5)]" : "border-line bg-card/45",
        )}
      >
        <Link href="/#home" aria-label="Vandana Travels, home" className="rounded-full">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex" onMouseLeave={() => setHovered(null)}>
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  onMouseEnter={() => setHovered(id)}
                  className={cn(
                    "relative block rounded-full px-4 py-2 text-sm transition-colors duration-300",
                    highlighted === id ? "text-ink" : "text-slate",
                  )}
                >
                  {highlighted === id && (
                    <m.span
                      layoutId="nav-highlight"
                      className="absolute inset-0 rounded-full bg-accent/8"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{label}</span>
                  {active === id && <span className="absolute bottom-1 left-1/2 h-0.5 w-3 -translate-x-1/2 rounded-full bg-cyan" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <a
            {...whatsappLinkProps()}
            aria-label="Chat on WhatsApp"
            className="hidden size-11 place-items-center rounded-full text-slate transition-colors hover:bg-accent/8 hover:text-accent sm:grid"
          >
            <WhatsAppIcon className="size-5" />
          </a>
          <ButtonLink href="/#enquiry" className="px-5 text-sm max-[419px]:hidden">
            Book a Ride
          </ButtonLink>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
            className="grid size-12 place-items-center rounded-full transition-colors hover:bg-accent/8 lg:hidden"
          >
            <Menu className="size-6" />
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} active={active} />
    </header>
  );
}
