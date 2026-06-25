"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Combien de temps faut-il pour lancer un projet ?",
    a: "En général entre 10 et 21 jours selon le package choisi, de l'audit jusqu'au lancement.",
  },
  {
    q: "Travaillez-vous avec tous les secteurs d'activité ?",
    a: "Oui — restauration, santé, immobilier, e-commerce, services... Nous adaptons la stratégie à votre secteur.",
  },
  {
    q: "Est-ce que je peux suivre l'avancement de mon projet ?",
    a: "Oui, chaque client a accès à un portail client pour suivre l'avancement, valider les livrables et discuter avec son account manager.",
  },
  {
    q: "Gérez-vous aussi la publicité après le lancement ?",
    a: "Oui, nous proposons une gestion mensuelle des campagnes Meta, Google et TikTok Ads avec optimisation continue.",
  },
  {
    q: "Quels moyens de paiement acceptez-vous ?",
    a: "Virement bancaire, paiement en ligne local, et Stripe pour les clients internationaux.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="border-y border-border bg-card/40 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Questions fréquentes
          </h2>
        </div>

        <Accordion multiple={false} className="mt-10">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={i}>
              <AccordionTrigger className="text-left">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
