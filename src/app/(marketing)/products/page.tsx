import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PRODUCTS, ROADMAP } from "@/content/products";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/marketing/page-header";
import { StatusBadge } from "@/components/marketing/product-list";
import { CtaSection } from "@/components/marketing/cta-section";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Xylont builds AI-powered explainable observability systems. The first product, a visual software engineering environment, is at MVP stage.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        lead="Xylont builds professional, AI-powered explainable observability systems. The visual software engineering environment is the first of them, and its MVP is what we are working on now. We say plainly what is available, what is being built and what is planned."
      />

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-16">
        {PRODUCTS.map((product) => {
          const external = product.action.href.startsWith("http");
          return (
            <Card key={product.id}>
              <section id={product.id} aria-labelledby={`${product.id}-title`}>
                <CardContent className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr]">
                  <div>
                    <StatusBadge status={product.status} />
                    <h2
                      id={`${product.id}-title`}
                      className="mt-4 text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
                    >
                      {product.name}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                      {product.statusNote}
                    </p>
                    <p className="mt-5 leading-7 text-[var(--color-text-primary)]">
                      {product.description}
                    </p>
                    <p className="mt-4 text-sm leading-6 text-[var(--color-text-muted)]">
                      <span className="font-medium text-[var(--color-text-primary)]">Who it is for: </span>
                      {product.audience}
                    </p>
                    <div className="mt-6">
                      <Button asChild variant={product.status === "Planned" ? "secondary" : "primary"}>
                        {external ? (
                          <a href={product.action.href}>{product.action.label}</a>
                        ) : (
                          <Link href={product.action.href}>{product.action.label}</Link>
                        )}
                      </Button>
                    </div>
                  </div>
                  <ul className="space-y-3 self-center rounded-xl bg-[var(--color-bg-secondary)] p-5">
                    {product.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-6 text-[var(--color-text-primary)]">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </section>
            </Card>
          );
        })}
      </div>

      <section id="roadmap" className="border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
            Roadmap
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--color-text-muted)]">
            The first product comes first, and within it comprehension and controlled
            change, because they test the central idea. Further observability systems build
            on what it proves. This is a plan, and it will change as we learn.
          </p>
          <ol className="mt-10 grid gap-6 lg:grid-cols-3">
            {ROADMAP.map((phase) => (
              <li
                key={phase.stage}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card-bg)] p-6 shadow-[var(--color-card-shadow)]"
              >
                <p className="font-mono text-sm font-medium text-[var(--color-accent)]">
                  {phase.stage}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[var(--color-text-primary)]">
                  {phase.title}
                </h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--color-text-muted)] marker:text-[var(--color-border-strong)]">
                  {phase.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
