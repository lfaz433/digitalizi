"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";

const problems = [
  "Pas de site web professionnel",
  "Réseaux sociaux inactifs",
  "Publicités inefficaces qui brûlent le budget",
  "Image de marque amateur",
  "Gestion manuelle des prospects",
];

export function Problem() {
  return (
    <section className="border-y border-border bg-card/40 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Votre entreprise perd-elle des clients chaque semaine&nbsp;?
        </motion.h2>
        <p className="mt-4 text-muted-foreground">
          Ce sont les 5 signes que vous laissez de l&apos;argent sur la table.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {problems.map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="flex items-center gap-3 rounded-xl border border-border bg-background p-4 text-left"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-destructive/15 text-destructive">
                <X className="h-4 w-4" />
              </span>
              <span className="text-sm sm:text-base">{p}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
