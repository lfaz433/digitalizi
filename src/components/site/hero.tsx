"use client";

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CALENDLY_URL } from "@/lib/constants";
import { ArrowRight, PlayCircle, TrendingUp, Users, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, color-mix(in oklch, var(--primary) 18%, transparent), transparent)",
        }}
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Agence de croissance digitale
          </div>

          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Digitalisez
            <br />
            votre entreprise
          </h1>

          <p className="mt-5 max-w-xl text-xl font-medium leading-snug text-foreground/90 sm:text-2xl">
            Obtenez <span className="text-primary">plus de clients</span>{" "}
            grâce à un système complet de croissance.
          </p>

          <p className="mt-4 max-w-xl text-base text-muted-foreground">
            Branding, création de contenu, publicité Meta &amp; Google, sites
            web et automatisation commerciale — tout est géré par une seule
            équipe.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Réserver un appel stratégique
              <ArrowRight className="ml-1 h-4 w-4" />
            </a>
            <a
              href="#portfolio"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
            >
              <PlayCircle className="mr-1 h-4 w-4" />
              Voir nos réalisations
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              50+ clients accompagnés
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              +180% leads générés
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-primary" />
              4.9/5 satisfaction client
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <div className="relative rounded-2xl border border-border bg-card p-3 shadow-2xl shadow-black/40">
            <div className="flex items-center gap-1.5 px-2 pb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-chart-4/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
              <span className="ml-3 flex h-7 items-center rounded-md bg-muted px-3 text-xs text-muted-foreground">
                ▶ Vidéo de présentation — 60s
              </span>
            </div>
            <div className="flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-secondary to-muted">
              <PlayCircle className="h-16 w-16 text-primary/90" />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-muted p-3">
                <p className="text-xs text-muted-foreground">CA généré</p>
                <p className="text-lg font-semibold text-primary">+320k DA</p>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <p className="text-xs text-muted-foreground">Leads / mois</p>
                <p className="text-lg font-semibold text-primary">+540</p>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <p className="text-xs text-muted-foreground">Délai moyen</p>
                <p className="text-lg font-semibold text-primary">11 jours</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute -top-6 -right-6 hidden rounded-xl border border-border bg-card px-4 py-3 shadow-xl sm:block"
          >
            <p className="text-xs text-muted-foreground">Sites réalisés</p>
            <p className="text-2xl font-bold">35+</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
