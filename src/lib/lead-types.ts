export type LeadAnswer = {
  question: string;
  answer: string;
};

export type Lead = {
  id: string;
  createdAt: string;
  service: string;
  name: string;
  phone: string;
  email: string;
  budget: string;
  outcome: "accepted" | "rejected";
  answers: LeadAnswer[];
};

export type LeadInput = Omit<Lead, "id" | "createdAt">;
