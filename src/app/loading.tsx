import { LogoMark } from "@/components/ui/Logo";

export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="grid min-h-svh place-items-center">
      <LogoMark className="size-14 animate-pulse" />
    </div>
  );
}
