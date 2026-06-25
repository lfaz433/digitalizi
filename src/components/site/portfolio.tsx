"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Globe, Megaphone, Palette, TrendingUp } from "lucide-react";
import type { PortfolioItemRow } from "@/lib/content-store";

const categories = [
  { value: "sites", label: "Sites réalisés", icon: Globe },
  { value: "ads", label: "Publicités", icon: Megaphone },
  { value: "design", label: "Créations graphiques", icon: Palette },
  { value: "resultats", label: "Résultats clients", icon: TrendingUp },
];

export function Portfolio({ items }: { items: PortfolioItemRow[] }) {
  return (
    <section id="portfolio" className="border-y border-border bg-card/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Nos réalisations
          </h2>
          <p className="mt-4 text-muted-foreground">
            Avant / après, sites, publicités, créations et résultats clients.
          </p>
        </div>

        <Tabs defaultValue="sites" className="mt-12">
          <TabsList className="mx-auto flex h-auto flex-wrap justify-center gap-2 bg-transparent">
            {categories.map((c) => (
              <TabsTrigger
                key={c.value}
                value={c.value}
                className="gap-2 rounded-full border border-border data-[state=active]:border-primary data-[state=active]:bg-primary/15 data-[state=active]:text-primary"
              >
                <c.icon className="h-4 w-4" />
                {c.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((c) => {
            const categoryItems = items.filter((i) => i.category === c.value);
            return (
              <TabsContent key={c.value} value={c.value} className="mt-10">
                {categoryItems.length === 0 ? (
                  <p className="py-10 text-center text-sm text-muted-foreground">
                    Aucune réalisation ajoutée pour le moment.
                  </p>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {categoryItems.map((item) => (
                      <div
                        key={item.id}
                        className="group flex aspect-[4/3] flex-col justify-between rounded-xl border border-border bg-background p-5"
                      >
                        <c.icon className="h-6 w-6 text-primary/70" />
                        <p className="text-sm font-medium">{item.title}</p>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
