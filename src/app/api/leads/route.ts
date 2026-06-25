import { NextRequest, NextResponse } from "next/server";
import { addLead } from "@/lib/lead-store";
import type { LeadAnswer } from "@/lib/lead-types";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    !isNonEmptyString(body.service) ||
    !isNonEmptyString(body.name) ||
    !isNonEmptyString(body.phone) ||
    !isNonEmptyString(body.email) ||
    !isNonEmptyString(body.budget) ||
    (body.outcome !== "accepted" && body.outcome !== "rejected")
  ) {
    return NextResponse.json({ error: "Données invalides" }, { status: 400 });
  }

  const answers: LeadAnswer[] = Array.isArray(body.answers)
    ? body.answers.filter(
        (a: unknown): a is LeadAnswer =>
          typeof a === "object" &&
          a !== null &&
          isNonEmptyString((a as LeadAnswer).question) &&
          isNonEmptyString((a as LeadAnswer).answer)
      )
    : [];

  const lead = await addLead({
    service: body.service,
    name: body.name,
    phone: body.phone,
    email: body.email,
    budget: body.budget,
    outcome: body.outcome,
    answers,
  });

  return NextResponse.json({ lead }, { status: 201 });
}
