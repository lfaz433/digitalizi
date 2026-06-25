import "server-only";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  services,
  serviceQuestions,
  portfolioItems,
  pricingPlans,
} from "@/db/schema";

export type ServiceRow = typeof services.$inferSelect;
export type ServiceQuestionRow = typeof serviceQuestions.$inferSelect;
export type PortfolioItemRow = typeof portfolioItems.$inferSelect;
export type PricingPlanRow = typeof pricingPlans.$inferSelect;

export async function getActiveServices(): Promise<ServiceRow[]> {
  return db
    .select()
    .from(services)
    .where(eq(services.active, true))
    .orderBy(asc(services.position));
}

export async function getAllServices(): Promise<ServiceRow[]> {
  return db.select().from(services).orderBy(asc(services.position));
}

export async function getAllServiceQuestions(): Promise<ServiceQuestionRow[]> {
  return db
    .select()
    .from(serviceQuestions)
    .orderBy(asc(serviceQuestions.position));
}

export async function getServiceQuestionsByService(
  serviceId: string
): Promise<ServiceQuestionRow[]> {
  return db
    .select()
    .from(serviceQuestions)
    .where(eq(serviceQuestions.serviceId, serviceId))
    .orderBy(asc(serviceQuestions.position));
}

export async function getActivePortfolioItems(): Promise<PortfolioItemRow[]> {
  return db
    .select()
    .from(portfolioItems)
    .where(eq(portfolioItems.active, true))
    .orderBy(asc(portfolioItems.position));
}

export async function getAllPortfolioItems(): Promise<PortfolioItemRow[]> {
  return db.select().from(portfolioItems).orderBy(asc(portfolioItems.position));
}

export async function getActivePricingPlans(): Promise<PricingPlanRow[]> {
  return db
    .select()
    .from(pricingPlans)
    .where(eq(pricingPlans.active, true))
    .orderBy(asc(pricingPlans.position));
}

export async function getAllPricingPlans(): Promise<PricingPlanRow[]> {
  return db.select().from(pricingPlans).orderBy(asc(pricingPlans.position));
}
