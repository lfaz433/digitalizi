"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah B.",
    role: "Fondatrice, Boutique Lyna",
    quote:
      "En 2 mois, notre site et nos campagnes Meta nous ont apporté plus de clients que toute l'année précédente.",
    result: "+210% de ventes en ligne",
  },
  {
    name: "Karim T.",
    role: "Gérant, Cliniq Santé",
    quote:
      "L'équipe Digitalizi a géré le branding, le site et les pubs en parallèle. Zéro stress, résultats rapides.",
    result: "+540 demandes de rendez-vous",
  },
  {
    name: "Yasmine R.",
    role: "Directrice, Atlas Immo",
    quote:
      "Un vrai système, pas juste des prestations isolées. On voit l'avancement en temps réel sur le portail client.",
    result: "ROAS x4.2 sur Google Ads",
  },
];

export function Testimonials() {
  return (
    <section className="border-y border-border bg-card/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ils nous font confiance
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="h-full border-border bg-background p-6">
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-primary" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{t.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm font-semibold text-primary">
                  {t.result}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
