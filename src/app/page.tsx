import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Problem } from "@/components/site/problem";
import { Solution } from "@/components/site/solution";
import { Portfolio } from "@/components/site/portfolio";
import { Process } from "@/components/site/process";
import { Testimonials } from "@/components/site/testimonials";
import { Pricing } from "@/components/site/pricing";
import { FAQ } from "@/components/site/faq";
import { FinalCTA } from "@/components/site/final-cta";
import { Footer } from "@/components/site/footer";
import {
  getActiveServices,
  getAllServiceQuestions,
  getActivePortfolioItems,
  getActivePricingPlans,
} from "@/lib/content-store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [services, serviceQuestions, portfolioItems, pricingPlans] =
    await Promise.all([
      getActiveServices(),
      getAllServiceQuestions(),
      getActivePortfolioItems(),
      getActivePricingPlans(),
    ]);

  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Problem />
        <Solution services={services} questions={serviceQuestions} />
        <Portfolio items={portfolioItems} />
        <Process />
        <Testimonials />
        <Pricing plans={pricingPlans} />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
