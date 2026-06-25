"use client";

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CALENDLY_URL } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="cta" className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-10 sm:p-14"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Prêt à développer votre entreprise ?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Réservez un appel stratégique gratuit de 20 minutes — on analyse
            votre situation et on vous dit exactement comment on peut vous
            aider.
          </p>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "mt-8")}
          >
            Réserver un appel
            <ArrowRight className="ml-1 h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
