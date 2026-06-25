import "server-only";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { leads } from "@/db/schema";
import type { Lead, LeadInput, LeadAnswer, LeadStatus } from "@/lib/lead-types";

function toLead(row: typeof leads.$inferSelect): Lead {
  return {
    id: row.id,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    service: row.service,
    name: row.name,
    phone: row.phone,
    email: row.email,
    budget: row.budget,
    outcome: row.outcome as Lead["outcome"],
    status: row.status as LeadStatus,
    notes: row.notes,
    answers: row.answers as LeadAnswer[],
  };
}

export async function getLeads(): Promise<Lead[]> {
  const rows = await db.select().from(leads).orderBy(desc(leads.createdAt));
  return rows.map(toLead);
}

export async function addLead(input: LeadInput): Promise<Lead> {
  const [row] = await db
    .insert(leads)
    .values({
      service: input.service,
      name: input.name,
      phone: input.phone,
      email: input.email,
      budget: input.budget,
      outcome: input.outcome,
      answers: input.answers,
    })
    .returning();
  return toLead(row);
}

export async function updateLead(
  id: string,
  patch: Partial<Pick<Lead, "status" | "notes">>
): Promise<Lead | null> {
  const [row] = await db
    .update(leads)
    .set({ ...patch, updatedAt: new Date() })
    .where(eq(leads.id, id))
    .returning();
  return row ? toLead(row) : null;
}
