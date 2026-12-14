import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS, type ProductStatus } from "@/content/products";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

export function StatusBadge({ status }: { status: ProductStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 self-start rounded-full border px-2.5 py-0.5 text-xs font-medium",
        status === "Available" &&
          "border-[var(--color-success)] text-[var(--color-success)]",
        status === "In development" &&
          "border-[var(--color-accent)] text-[var(--color-accent)]",
        status === "Planned" &&
          "border-dashed border-[var(--color-border-strong)] text-[var(--color-text-muted)]"
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "Available" && "bg-[var(--color-success)]",
          status === "In development" && "bg-[var(--color-accent)]",
          status === "Planned" && "bg-[var(--color-border-strong)]"
        )}
      />
      {status}
    </span>
  );
}

export function ProductList() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
            Products
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-[var(--color-text-muted)]">
            A family of explainable observability systems. The first is in development
            now; the others follow from the same foundations.
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 font-medium text-[var(--color-accent)] hover:underline"
        >
          All products and roadmap
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {PRODUCTS.map((product) => (
          <Card key={product.id} className="relative transition-colors hover:border-[var(--color-accent)]">
            <CardContent className="flex h-full flex-col">
              <StatusBadge status={product.status} />
              <h3 className="mt-4 text-xl font-semibold text-[var(--color-text-primary)]">
                <Link href={`/products#${product.id}`} className="after:absolute after:inset-0">
                  {product.name}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">
                {product.summary}
              </p>
              <p className="mt-auto pt-5 text-xs text-[var(--color-text-muted)]">
                {product.statusNote}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
