"use client";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="font-display text-4xl text-brand-ink">Something went wrong</h1>
      <p className="mt-3 text-muted">Please try again. If the problem continues, contact us on WhatsApp.</p>
      <Button onClick={reset} className="mt-8">Try again</Button>
    </Container>
  );
}
