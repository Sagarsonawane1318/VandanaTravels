"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { Modal } from "@/components/ui/Modal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  active: string | null;
}

export function MobileMenu({ open, onClose, active }: MobileMenuProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      label="Menu"
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-linear-to-b from-card to-page p-3"
    >
      {/* Any link closes the menu; the browser then scrolls to its section. */}
      <div
        className="flex min-h-full flex-col"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) onClose();
        }}
      >
        <div className="flex h-16 items-center justify-between pr-2 pl-5">
          <Logo />
          <button type="button" aria-label="Close menu" onClick={onClose} className="grid size-12 place-items-center rounded-full hover:bg-accent/8">
            <X className="size-6" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-1 items-center px-5 py-6">
          <ul className="w-full">
            {navigation.map(({ id, label }, index) => (
              <li key={id} className="border-b border-line">
                <Link
                  href={`/#${id}`}
                  className={cn("block w-fit py-4 font-display text-3xl tracking-tight", open && "animate-rise", active === id && "text-gradient")}
                  style={{ animationDelay: `${index * 60 + 80}ms` }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3 px-5 pb-6">
          <ButtonLink href="/#enquiry" arrow fill="always">
            Book Your Ride
          </ButtonLink>
          <WhatsAppButton fill="always">Chat on WhatsApp</WhatsAppButton>
        </div>
      </div>
    </Modal>
  );
}
