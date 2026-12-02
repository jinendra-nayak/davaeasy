import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">404</p>
      <h1 className="mt-3 font-display text-4xl text-brand-ink">We couldn’t find that page</h1>
      <p className="mt-3 text-muted">The page may have moved, or the product may no longer be listed.</p>
      <LinkButton href="/medicines" className="mt-8">Browse medicines</LinkButton>
    </Container>
  );
}
