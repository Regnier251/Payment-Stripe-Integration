import Link from "next/link";
import { ArrowUpRight, Repeat2, Wallet } from "lucide-react";

import { billingLabel, billingSuffix, formatPrice } from "@/lib/format";
import type { Service } from "@/lib/types";

/**
 * Catalog card (server component — pure presentation, zero client JS).
 * The whole card is one Link: bigger tap target, better a11y.
 */
export function ServiceCard({ service }: { service: Service }) {
  const recurring = service.billing_type === "recurring";

  return (
    <Link
      href={`/servicios/${service.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-border/80 bg-card p-6 transition-colors hover:border-accent/60"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
            recurring
              ? "border-accent/40 bg-accent/10 text-accent"
              : "border-border bg-background text-muted"
          }`}
        >
          {recurring ? (
            <Repeat2 className="size-3" />
          ) : (
            <Wallet className="size-3" />
          )}
          {billingLabel(service.billing_type)}
        </span>
        <ArrowUpRight className="size-4 text-muted/50 transition-colors group-hover:text-accent" />
      </div>

      <h2 className="mt-4 text-lg font-semibold tracking-tight">
        {service.title}
      </h2>

      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
        {service.description}
      </p>

      <div className="mt-auto pt-6">
        <p className="text-2xl font-bold tracking-tight">
          {formatPrice(service.price, service.currency)}
          {billingSuffix(service.billing_type) && (
            <span className="text-sm font-medium text-muted">
              {" "}
              {billingSuffix(service.billing_type)}
            </span>
          )}
        </p>
        <p className="mt-3 text-xs font-medium text-muted/80 group-hover:text-accent">
          Ver detalle y contratar
        </p>
      </div>
    </Link>
  );
}
