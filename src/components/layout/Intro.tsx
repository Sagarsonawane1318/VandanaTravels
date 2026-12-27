import { LogoMark } from "@/components/ui/Logo";

/** A one-second branded opening that clears itself in CSS. */
export function Intro() {
  return (
    <div aria-hidden className="intro pointer-events-none fixed inset-0 z-100 grid place-items-center bg-page">
      <LogoMark className="size-20" />
    </div>
  );
}
