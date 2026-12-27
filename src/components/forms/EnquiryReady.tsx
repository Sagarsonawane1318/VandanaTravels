"use client";

import { Check, Copy, Pencil } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import type { EnquiryResult } from "@/lib/enquiry";

/** Shown after a valid submission. It never says the enquiry was sent, because the customer sends it. */
export function EnquiryReady({ result, onEdit }: { result: EnquiryResult; onEdit: () => void }) {
  const [copied, setCopied] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => heading.current?.focus(), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="animate-rise">
      <span className="grid size-14 place-items-center rounded-full bg-cyan/15 text-accent">
        <Check aria-hidden className="size-7" />
      </span>
      <h3 ref={heading} tabIndex={-1} className="mt-6 text-3xl focus:outline-none">Your enquiry is ready to send.</h3>
      <p className="mt-3 leading-relaxed text-muted">
        {result.url
          ? "WhatsApp should have opened with the message below. Press send there to reach us. If it did not open, use the button."
          : "WhatsApp is not connected to this website yet. Copy the message below and share it with our team."}{" "}
        Your ride is confirmed only after we agree availability and pricing with you.
      </p>
      <pre className="mt-6 max-h-80 overflow-y-auto rounded-2xl border border-line bg-page/60 p-5 font-sans text-sm leading-relaxed whitespace-pre-wrap wrap-anywhere text-slate">
        {result.message}
      </pre>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {result.url && (
          <ButtonLink href={result.url} target="_blank" rel="noopener noreferrer" arrow>Open WhatsApp</ButtonLink>
        )}
        <Button variant={result.url ? "secondary" : "primary"} onClick={copy}>
          <Copy aria-hidden className="size-4" />
          <span aria-live="polite">{copied ? "Copied" : "Copy Message"}</span>
        </Button>
        <Button variant="secondary" onClick={onEdit}>
          <Pencil aria-hidden className="size-4" />
          Edit Details
        </Button>
      </div>
    </div>
  );
}
