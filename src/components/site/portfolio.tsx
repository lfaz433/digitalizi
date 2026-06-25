"use client";

import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowUpRight, Globe, Megaphone, Palette, TrendingUp } from "lucide-react";
import type { PortfolioItemRow } from "@/lib/content-store";
import type { LucideIcon } from "lucide-react";

const categories = [
  { value: "sites", label: "Sites réalisés", icon: Globe },
  { value: "ads", label: "Publicités", icon: Megaphone },
  { value: "design", label: "Créations graphiques", icon: Palette },
  { value: "resultats", label: "Résultats clients", icon: TrendingUp },
];

function PortfolioCard({ item, icon: Icon }: { item: PortfolioItemRow; icon: LucideIcon }) {
  if (item.imageUrl) {
    return (
      <div className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-background">
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
          <p className="text-sm font-medium text-white">{item.title}</p>
          {item.projectUrl && (
            <a
              href={item.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-background transition-colors hover:bg-primary"
            >
              Voir le projet
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[4/3] flex-col justify-between rounded-xl border border-border bg-background p-5">
      <Icon className="h-6 w-6 text-primary/70" />
      <div>
        <p className="text-sm font-medium">{item.title}</p>
        {item.projectUrl && (
          <a
            href={item.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            Voir le projet
            <ArrowUpRight className="h-3 w-3" />
          </a>
        )}
      </div>
    </div>
  );
}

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
                      <PortfolioCard key={item.id} item={item} icon={c.icon} />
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
