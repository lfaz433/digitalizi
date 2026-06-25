"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/current-admin";
import { updateLead } from "@/lib/lead-store";
import type { LeadStatus } from "@/lib/lead-types";

const VALID_STATUSES: LeadStatus[] = [
  "new",
  "contacted",
  "qualified",
  "won",
  "lost",
];

export async function updateLeadStatusAction(id: string, status: LeadStatus) {
  await requireAdmin();
  if (!VALID_STATUSES.includes(status)) {
    throw new Error("Statut invalide");
  }
  await updateLead(id, { status });
  revalidatePath("/admin");
}

export async function updateLeadNotesAction(id: string, notes: string) {
  await requireAdmin();
  await updateLead(id, { notes });
  revalidatePath("/admin");
}
