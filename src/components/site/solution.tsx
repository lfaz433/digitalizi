"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { DialogTrigger } from "@/components/ui/dialog";
import { QualificationDialog } from "@/components/site/qualification-dialog";
import { buildServiceConfig } from "@/lib/qualification-data";
import { getIcon } from "@/components/site/icon-map";
import { ArrowRight } from "lucide-react";
import type { ServiceRow, ServiceQuestionRow } from "@/lib/content-store";

export function Solution({
  services,
  questions,
}: {
  services: ServiceRow[];
  questions: ServiceQuestionRow[];
}) {
  return (
    <section id="solution" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Un système complet pour attirer, convertir et fidéliser vos
            clients
          </h2>
          <p className="mt-4 text-muted-foreground">
            Quatre piliers, une seule équipe, un seul interlocuteur.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = getIcon(s.icon);
            const items = s.items as string[];
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="flex h-full flex-col border-border bg-card p-6 transition-colors hover:border-primary/50">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                  <ul className="mt-3 flex-1 space-y-1.5 text-sm text-muted-foreground">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <QualificationDialog
                    service={buildServiceConfig(
                      s.id,
                      s.title,
                      questions.filter((q) => q.serviceId === s.id)
                    )}
                    trigger={
                      <DialogTrigger className="mt-5 flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                        Démarrer
                        <ArrowRight className="h-3.5 w-3.5" />
                      </DialogTrigger>
                    }
                  />
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
