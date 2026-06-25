import { config } from "dotenv";
config({ path: ".env.local" });

import bcrypt from "bcryptjs";
import { adminUsers, services, portfolioItems, pricingPlans } from "./schema";

async function seed() {
  const { db } = await import("./client");
  const existingServices = await db.select().from(services);
  if (existingServices.length === 0) {
    await db.insert(services).values([
      {
        slug: "branding",
        title: "Branding",
        icon: "palette",
        items: ["Logo", "Identité visuelle", "Charte graphique"],
        position: 0,
      },
      {
        slug: "content",
        title: "Content Creation",
        icon: "camera",
        items: ["Photos", "Vidéos", "Réseaux sociaux"],
        position: 1,
      },
      {
        slug: "web",
        title: "Web Development",
        icon: "code2",
        items: ["Site vitrine", "E-commerce", "Portails clients"],
        position: 2,
      },
      {
        slug: "ads",
        title: "Media Buying",
        icon: "megaphone",
        items: ["Meta Ads", "Google Ads", "TikTok Ads"],
        position: 3,
      },
    ]);
    console.log("Seeded services");
  }

  const existingPortfolio = await db.select().from(portfolioItems);
  if (existingPortfolio.length === 0) {
    await db.insert(portfolioItems).values([
      { category: "sites", title: "Restaurant Le Comptoir", position: 0 },
      { category: "sites", title: "Cabinet Avocats Nour", position: 1 },
      { category: "sites", title: "Boutique Bijoux Lyna", position: 2 },
      { category: "sites", title: "Cliniq Santé", position: 3 },
      { category: "ads", title: "Lancement produit — Meta Ads", position: 0 },
      { category: "ads", title: "Génération de leads — Google Ads", position: 1 },
      { category: "ads", title: "Campagne TikTok e-commerce", position: 2 },
      { category: "ads", title: "Retargeting catalogue", position: 3 },
      { category: "design", title: "Identité visuelle Atlas Immo", position: 0 },
      { category: "design", title: "Brandbook Café Noir", position: 1 },
      { category: "design", title: "Packaging Cosmétiques Aura", position: 2 },
      { category: "design", title: "Charte graphique Studio Fit", position: 3 },
      { category: "resultats", title: "+180% de leads en 3 mois", position: 0 },
      { category: "resultats", title: "ROAS x4.2 sur Meta Ads", position: 1 },
      { category: "resultats", title: "+540 demandes de devis/mois", position: 2 },
      { category: "resultats", title: "Délai moyen de livraison : 11 jours", position: 3 },
    ]);
    console.log("Seeded portfolio items");
  }

  const existingPlans = await db.select().from(pricingPlans);
  if (existingPlans.length === 0) {
    await db.insert(pricingPlans).values([
      {
        name: "Starter",
        priceLabel: "À partir de 45 000 DA",
        delayLabel: "Livraison : 10 jours",
        description: "Pour démarrer votre présence digitale.",
        features: [
          "Logo + identité visuelle simple",
          "Site vitrine 1 page",
          "Mise en place réseaux sociaux",
          "1 campagne Ads de lancement",
        ],
        highlighted: false,
        position: 0,
      },
      {
        name: "Growth",
        priceLabel: "À partir de 95 000 DA",
        delayLabel: "Livraison : 18 jours",
        description: "Pour accélérer l'acquisition de clients.",
        features: [
          "Branding complet + brandbook",
          "Site web multi-pages",
          "Production de contenu mensuelle",
          "Gestion Meta & Google Ads",
          "Portail client + suivi en temps réel",
        ],
        highlighted: true,
        position: 1,
      },
      {
        name: "Premium",
        priceLabel: "Sur devis",
        delayLabel: "Livraison : selon scope",
        description: "Pour un système de croissance complet.",
        features: [
          "Tout Growth, en illimité",
          "E-commerce ou portail sur-mesure",
          "Stratégie multi-canal (Meta, Google, TikTok)",
          "Automatisation commerciale (CRM + workflows)",
          "Account manager dédié",
        ],
        highlighted: false,
        position: 2,
      },
    ]);
    console.log("Seeded pricing plans");
  }

  const existingUsers = await db.select().from(adminUsers);
  if (existingUsers.length === 0) {
    const passwordHash = await bcrypt.hash("Digitalizi2026!", 10);
    await db.insert(adminUsers).values({
      email: "admin@digitalizi.pro",
      passwordHash,
      name: "Admin Digitalizi",
    });
    console.log("Seeded admin user: admin@digitalizi.pro / Digitalizi2026!");
  }

  console.log("Done.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
