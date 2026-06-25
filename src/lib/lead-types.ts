export type LeadAnswer = {
  question: string;
  answer: string;
};

export type LeadStatus = "new" | "contacted" | "qualified" | "won" | "lost";

export type Lead = {
  id: string;
  createdAt: string;
  updatedAt: string;
  service: string;
  name: string;
  phone: string;
  email: string;
  budget: string;
  outcome: "accepted" | "rejected";
  status: LeadStatus;
  notes: string;
  answers: LeadAnswer[];
};

export type LeadInput = {
  service: string;
  name: string;
  phone: string;
  email: string;
  budget: string;
  outcome: "accepted" | "rejected";
  answers: LeadAnswer[];
};

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new: "Nouveau",
  contacted: "Contacté",
  qualified: "Qualifié",
  won: "Gagné",
  lost: "Perdu",
};
