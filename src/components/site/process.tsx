"use client";

import { motion } from "framer-motion";
import { Search, Target, Hammer, CheckCircle2, Rocket, TrendingUp } from "lucide-react";

const steps = [
  { icon: Search, title: "Audit", desc: "On analyse votre présence digitale actuelle et vos concurrents." },
  { icon: Target, title: "Stratégie", desc: "On définit les objectifs, le budget et le plan d'action." },
  { icon: Hammer, title: "Production", desc: "Branding, site, contenu et campagnes sont créés." },
  { icon: CheckCircle2, title: "Validation", desc: "Vous validez chaque livrable via votre portail client." },
  { icon: Rocket, title: "Lancement", desc: "Mise en ligne du site et activation des campagnes." },
  { icon: TrendingUp, title: "Optimisation", desc: "Suivi des résultats et amélioration continue." },
];

export function Process() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Comment nous travaillons
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="relative rounded-xl border border-border bg-card p-6"
            >
              <span className="absolute right-5 top-5 text-4xl font-bold text-muted/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
