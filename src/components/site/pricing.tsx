"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CALENDLY_URL } from "@/lib/constants";
import { Check } from "lucide-react";
import type { PricingPlanRow } from "@/lib/content-store";

export function Pricing({ plans }: { plans: PricingPlanRow[] }) {
  return (
    <section id="packages" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Des packages clairs, sans surprise
          </h2>
          <p className="mt-4 text-muted-foreground">
            Ce qui est inclus, les délais et le prix de départ — toujours
            transparent.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => {
            const features = p.features as string[];
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Card
                  className={cn(
                    "relative h-full p-6",
                    p.highlighted
                      ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                      : "border-border bg-card"
                  )}
                >
                  {p.highlighted && (
                    <Badge className="absolute -top-3 right-6 bg-primary text-primary-foreground">
                      Le plus choisi
                    </Badge>
                  )}
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {p.description}
                  </p>
                  <p className="mt-5 text-2xl font-bold">{p.priceLabel}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.delayLabel}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({
                        variant: p.highlighted ? "default" : "outline",
                      }),
                      "mt-8 w-full"
                    )}
                  >
                    Réserver un appel
                  </a>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
