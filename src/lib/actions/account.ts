"use server";

import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { db } from "@/db/client";
import { adminUsers } from "@/db/schema";
import { requireAdmin } from "@/lib/current-admin";

export async function updateAccountAction(input: {
  name: string;
  email: string;
  newPassword?: string;
}): Promise<{ error?: string }> {
  const admin = await requireAdmin();

  if (!input.name.trim() || !input.email.trim()) {
    return { error: "Nom et email requis" };
  }

  const patch: Partial<typeof adminUsers.$inferInsert> = {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
  };

  if (input.newPassword) {
    if (input.newPassword.length < 8) {
      return { error: "Le mot de passe doit contenir au moins 8 caractères" };
    }
    patch.passwordHash = await bcrypt.hash(input.newPassword, 10);
  }

  await db.update(adminUsers).set(patch).where(eq(adminUsers.id, admin.id));
  return {};
}
