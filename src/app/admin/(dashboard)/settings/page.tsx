import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  getAllServices,
  getAllServiceQuestions,
  getAllPortfolioItems,
  getAllPricingPlans,
} from "@/lib/content-store";
import { getCurrentAdmin } from "@/lib/current-admin";
import { ServicesEditor } from "@/components/admin/services-editor";
import { PortfolioEditor } from "@/components/admin/portfolio-editor";
import { PricingEditor } from "@/components/admin/pricing-editor";
import { AccountForm } from "@/components/admin/account-form";

export const dynamic = "force-dynamic";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const [services, serviceQuestions, portfolioItems, pricingPlans, admin] =
    await Promise.all([
      getAllServices(),
      getAllServiceQuestions(),
      getAllPortfolioItems(),
      getAllPricingPlans(),
      getCurrentAdmin(),
    ]);

  const defaultTab = ["services", "portfolio", "pricing", "account"].includes(
    tab ?? ""
  )
    ? tab!
    : "services";

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight">Paramètres</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Personnalise le contenu du site et gère ton compte.
      </p>

      <Tabs defaultValue={defaultTab} className="mt-6">
        <TabsList>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="portfolio">Réalisations</TabsTrigger>
          <TabsTrigger value="pricing">Packages</TabsTrigger>
          <TabsTrigger value="account">Mon compte</TabsTrigger>
        </TabsList>

        <TabsContent value="services" className="mt-6">
          <ServicesEditor services={services} questions={serviceQuestions} />
        </TabsContent>
        <TabsContent value="portfolio" className="mt-6">
          <PortfolioEditor items={portfolioItems} />
        </TabsContent>
        <TabsContent value="pricing" className="mt-6">
          <PricingEditor plans={pricingPlans} />
        </TabsContent>
        <TabsContent value="account" className="mt-6">
          {admin && <AccountForm admin={admin} />}
        </TabsContent>
      </Tabs>
    </>
  );
}
