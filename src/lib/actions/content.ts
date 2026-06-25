"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { put, del } from "@vercel/blob";
import { db } from "@/db/client";
import {
  services,
  serviceQuestions,
  portfolioItems,
  pricingPlans,
} from "@/db/schema";
import { requireAdmin } from "@/lib/current-admin";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/admin/settings");
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// ---------- Services ----------

export type ServiceInput = {
  title: string;
  icon: string;
  items: string[];
  position: number;
  active: boolean;
};

export async function createServiceAction(input: ServiceInput) {
  await requireAdmin();
  await db.insert(services).values({
    slug: slugify(input.title) || crypto.randomUUID(),
    title: input.title,
    icon: input.icon,
    items: input.items,
    position: input.position,
    active: input.active,
  });
  revalidateAll();
}

export async function updateServiceAction(
  id: string,
  input: ServiceInput
) {
  await requireAdmin();
  await db
    .update(services)
    .set({
      title: input.title,
      icon: input.icon,
      items: input.items,
      position: input.position,
      active: input.active,
    })
    .where(eq(services.id, id));
  revalidateAll();
}

export async function deleteServiceAction(id: string) {
  await requireAdmin();
  await db.delete(services).where(eq(services.id, id));
  revalidateAll();
}

// ---------- Service questions ----------

export type ServiceQuestionInput = {
  serviceId: string;
  label: string;
  type: "choice" | "text";
  options: string[];
  placeholder: string;
  position: number;
};

export async function createServiceQuestionAction(
  input: ServiceQuestionInput
) {
  await requireAdmin();
  await db.insert(serviceQuestions).values(input);
  revalidateAll();
}

export async function updateServiceQuestionAction(
  id: string,
  input: ServiceQuestionInput
) {
  await requireAdmin();
  await db
    .update(serviceQuestions)
    .set(input)
    .where(eq(serviceQuestions.id, id));
  revalidateAll();
}

export async function deleteServiceQuestionAction(id: string) {
  await requireAdmin();
  await db.delete(serviceQuestions).where(eq(serviceQuestions.id, id));
  revalidateAll();
}

// ---------- Portfolio items ----------

export type PortfolioItemInput = {
  category: string;
  title: string;
  imageUrl: string | null;
  projectUrl: string | null;
  position: number;
  active: boolean;
};

export async function createPortfolioItemAction(input: PortfolioItemInput) {
  await requireAdmin();
  await db.insert(portfolioItems).values(input);
  revalidateAll();
}

export async function updatePortfolioItemAction(
  id: string,
  input: PortfolioItemInput
) {
  await requireAdmin();

  const [existing] = await db
    .select({ imageUrl: portfolioItems.imageUrl })
    .from(portfolioItems)
    .where(eq(portfolioItems.id, id))
    .limit(1);

  if (existing?.imageUrl && existing.imageUrl !== input.imageUrl) {
    await del(existing.imageUrl).catch(() => {});
  }

  await db.update(portfolioItems).set(input).where(eq(portfolioItems.id, id));
  revalidateAll();
}

export async function deletePortfolioItemAction(id: string) {
  await requireAdmin();

  const [existing] = await db
    .select({ imageUrl: portfolioItems.imageUrl })
    .from(portfolioItems)
    .where(eq(portfolioItems.id, id))
    .limit(1);

  if (existing?.imageUrl) {
    await del(existing.imageUrl).catch(() => {});
  }

  await db.delete(portfolioItems).where(eq(portfolioItems.id, id));
  revalidateAll();
}

export async function uploadPortfolioImageAction(
  formData: FormData
): Promise<{ url?: string; error?: string }> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Aucun fichier reçu" };
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return { error: "Format non supporté (JPEG, PNG, WEBP ou GIF uniquement)" };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return { error: "Image trop lourde (5 Mo maximum)" };
  }

  const extension = file.type.split("/")[1];
  const blob = await put(
    `portfolio/${crypto.randomUUID()}.${extension}`,
    file,
    { access: "public", addRandomSuffix: false }
  );

  return { url: blob.url };
}

// ---------- Pricing plans ----------

export type PricingPlanInput = {
  name: string;
  priceLabel: string;
  delayLabel: string;
  description: string;
  features: string[];
  highlighted: boolean;
  position: number;
  active: boolean;
};

export async function createPricingPlanAction(input: PricingPlanInput) {
  await requireAdmin();
  await db.insert(pricingPlans).values(input);
  revalidateAll();
}

export async function updatePricingPlanAction(
  id: string,
  input: PricingPlanInput
) {
  await requireAdmin();
  await db.update(pricingPlans).set(input).where(eq(pricingPlans.id, id));
  revalidateAll();
}

export async function deletePricingPlanAction(id: string) {
  await requireAdmin();
  await db.delete(pricingPlans).where(eq(pricingPlans.id, id));
  revalidateAll();
}
