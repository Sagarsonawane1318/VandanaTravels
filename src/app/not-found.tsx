import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-svh flex-col items-start justify-center gap-6 pt-28 pb-16">
      <h1 className="text-[clamp(2.5rem,1.5rem+5vw,5rem)] leading-none">This road ends here.</h1>
      <p className="max-w-[44ch] text-lg text-muted">The page you are looking for does not exist or has moved.</p>
      <ButtonLink href="/" arrow>Back to Home</ButtonLink>
    </Container>
  );
}
