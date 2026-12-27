"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-svh flex-col items-start justify-center gap-6 pt-28 pb-16">
      <h1 className="text-[clamp(2.5rem,1.5rem+5vw,5rem)] leading-none">We hit a bump.</h1>
      <p className="max-w-[44ch] text-lg text-muted">This page did not load properly. Trying again usually fixes it.</p>
      <Button onClick={retry}>Try Again</Button>
    </Container>
  );
}
