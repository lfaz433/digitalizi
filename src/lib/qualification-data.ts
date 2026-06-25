import type { ServiceQuestionRow } from "@/lib/content-store";

export type Question = {
  id: string;
  label: string;
  type: "choice" | "text" | "contact";
  options?: string[];
  placeholder?: string;
};

export type ServiceConfig = {
  id: string;
  title: string;
  questions: Question[];
};

export const CONTACT_QUESTION: Question = {
  id: "contact",
  label: "Vos coordonnées",
  type: "contact",
};

export const BUDGET_QUESTION: Question = {
  id: "budget",
  label: "Quel est votre budget approximatif pour ce projet ?",
  type: "choice",
  options: ["Moins de 10 000 DA", "Entre 10 000 et 100 000 DA", "Plus de 100 000 DA"],
};

export function buildServiceConfig(
  serviceId: string,
  title: string,
  questionRows: ServiceQuestionRow[]
): ServiceConfig {
  return {
    id: serviceId,
    title,
    questions: questionRows.map((q) => ({
      id: q.id,
      label: q.label,
      type: q.type as "choice" | "text",
      options: q.options as string[],
      placeholder: q.placeholder || undefined,
    })),
  };
}
