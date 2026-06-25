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

export const serviceQualifications: Record<string, ServiceConfig> = {
  branding: {
    id: "branding",
    title: "Branding",
    questions: [
      {
        id: "logo",
        label: "Avez-vous déjà un logo ?",
        type: "choice",
        options: ["Oui, j'ai déjà un logo", "Non, je dois en créer un"],
      },
      {
        id: "colors",
        label: "Avez-vous des couleurs ou un style préféré ?",
        type: "text",
        placeholder: "Ex : bleu et blanc, style minimaliste...",
      },
      {
        id: "competitors",
        label: "Pouvez-vous citer 1 à 2 concurrents ?",
        type: "text",
        placeholder: "Nom de vos concurrents",
      },
    ],
  },
  content: {
    id: "content",
    title: "Content Creation",
    questions: [
      {
        id: "photos",
        label: "Avez-vous déjà des photos disponibles ?",
        type: "choice",
        options: ["Oui", "Non", "Quelques-unes"],
      },
      {
        id: "videos",
        label: "Avez-vous déjà des vidéos disponibles ?",
        type: "choice",
        options: ["Oui", "Non", "Quelques-unes"],
      },
      {
        id: "frequence",
        label: "Quelle fréquence de publication souhaitez-vous ?",
        type: "choice",
        options: ["Hebdomadaire", "Mensuelle", "Ponctuelle"],
      },
    ],
  },
  web: {
    id: "web",
    title: "Web Development",
    questions: [
      {
        id: "domaine",
        label: "Avez-vous déjà un nom de domaine ?",
        type: "choice",
        options: ["Oui, j'en ai déjà un", "Non, j'ai besoin d'aide"],
      },
      {
        id: "produits",
        label: "Combien de produits / services souhaitez-vous présenter ?",
        type: "text",
        placeholder: "Ex : 10 produits, 3 services...",
      },
      {
        id: "photos-web",
        label: "Avez-vous des photos prêtes pour le site ?",
        type: "choice",
        options: ["Oui", "Non", "Partiellement"],
      },
    ],
  },
  ads: {
    id: "ads",
    title: "Media Buying",
    questions: [
      {
        id: "objectif",
        label: "Quel est votre objectif principal ?",
        type: "choice",
        options: ["Générer des leads", "Vendre en ligne", "Notoriété de marque"],
      },
      {
        id: "experience-ads",
        label: "Avez-vous déjà lancé des campagnes publicitaires ?",
        type: "choice",
        options: ["Oui", "Non, c'est la première fois"],
      },
      {
        id: "audience",
        label: "Quelle audience souhaitez-vous cibler ?",
        type: "text",
        placeholder: "Ex : femmes 25-40 ans, Alger...",
      },
    ],
  },
};

export function getServiceQuestions(
  slug: string,
  title: string
): ServiceConfig {
  return serviceQualifications[slug] ?? { id: slug, title, questions: [] };
}
