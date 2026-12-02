import { Container } from "@/components/ui/container";

export function PolicyPage({ title, intro, sections }: { title: string; intro: string; sections: { h: string; p: string[] }[] }) {
  return (
    <Container className="max-w-3xl py-12 sm:py-16">
      <p className="mb-4 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">Draft — pending legal review before live sales</p>
      <h1 className="font-display text-4xl text-brand-ink sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg text-muted">{intro}</p>
      <div className="mt-10 space-y-8">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="font-display text-2xl text-brand-ink">{s.h}</h2>
            {s.p.map((t) => <p key={t} className="mt-3 leading-relaxed text-muted">{t}</p>)}
          </section>
        ))}
      </div>
    </Container>
  );
}
