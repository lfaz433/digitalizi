"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CALENDLY_URL } from "@/lib/constants";
import {
  BUDGET_QUESTION,
  CONTACT_QUESTION,
  type ServiceConfig,
} from "@/lib/qualification-data";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  XCircle,
} from "lucide-react";

type Outcome = "idle" | "accepted" | "rejected";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildCalendlyUrl(name: string, email: string, phone: string) {
  const url = new URL(CALENDLY_URL);
  url.searchParams.set("name", name);
  url.searchParams.set("email", email);
  url.searchParams.set("a1", phone);
  return url.toString();
}

export function QualificationDialog({
  service,
  trigger,
}: {
  service: ServiceConfig;
  trigger: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const [submitting, setSubmitting] = useState(false);

  const steps = [...service.questions, CONTACT_QUESTION, BUDGET_QUESTION];
  const current = steps[step];
  const isLastQuestion = step === steps.length - 1;

  function reset() {
    setStep(0);
    setAnswers({});
    setOutcome("idle");
    setSubmitting(false);
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setTimeout(reset, 200);
    }
  }

  async function submitLead(budget: string, result: "accepted" | "rejected") {
    setSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: service.title,
          name: answers.contact_name ?? "",
          phone: answers.contact_phone ?? "",
          email: answers.contact_email ?? "",
          budget,
          outcome: result,
          answers: service.questions.map((q) => ({
            question: q.label,
            answer: answers[q.id] ?? "",
          })),
        }),
      });
    } catch {
      // best-effort: don't block the funnel if the API call fails
    } finally {
      setSubmitting(false);
    }
  }

  function selectChoice(value: string) {
    const next = { ...answers, [current.id]: value };
    setAnswers(next);

    if (current.id === "budget") {
      const result = value === "Moins de 10 000 DA" ? "rejected" : "accepted";
      setOutcome(result);
      void submitLead(value, result);
      return;
    }

    if (isLastQuestion) return;
    setStep((s) => s + 1);
  }

  function submitText() {
    if (isLastQuestion) return;
    setStep((s) => s + 1);
  }

  function goBack() {
    if (outcome !== "idle") {
      setOutcome("idle");
      return;
    }
    setStep((s) => Math.max(0, s - 1));
  }

  const textValue = answers[current?.id] ?? "";
  const contactValid =
    (answers.contact_name ?? "").trim().length > 1 &&
    (answers.contact_phone ?? "").trim().length >= 8 &&
    EMAIL_REGEX.test(answers.contact_email ?? "");

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger}
      <DialogContent className="max-w-lg">
        {outcome === "idle" && current && (
          <>
            <DialogHeader>
              <p className="text-xs font-medium text-primary">
                {service.title} · Étape {step + 1}/{steps.length}
              </p>
              <DialogTitle className="text-lg">{current.label}</DialogTitle>
              <DialogDescription>
                Ces infos nous aident à préparer un devis adapté à votre
                projet.
              </DialogDescription>
            </DialogHeader>

            {current.type === "choice" && (
              <div className="flex flex-col gap-2">
                {current.options?.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => selectChoice(opt)}
                    className={cn(
                      "rounded-lg border border-border px-4 py-2.5 text-left text-sm transition-colors hover:border-primary hover:bg-primary/10",
                      answers[current.id] === opt &&
                        "border-primary bg-primary/15"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {current.type === "text" && (
              <div className="flex flex-col gap-3">
                <Input
                  autoFocus
                  value={textValue}
                  placeholder={current.placeholder}
                  onChange={(e) =>
                    setAnswers((a) => ({ ...a, [current.id]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && textValue.trim()) submitText();
                  }}
                />
                <button
                  disabled={!textValue.trim()}
                  onClick={submitText}
                  className={cn(buttonVariants(), "w-full disabled:opacity-40")}
                >
                  Continuer
                  <ArrowRight className="ml-1 h-4 w-4" />
                </button>
              </div>
            )}

            {current.type === "contact" && (
              <div className="flex flex-col gap-3">
                <Input
                  autoFocus
                  placeholder="Nom complet"
                  value={answers.contact_name ?? ""}
                  onChange={(e) =>
                    setAnswers((a) => ({ ...a, contact_name: e.target.value }))
                  }
                />
                <Input
                  type="tel"
                  placeholder="Numéro de téléphone"
                  value={answers.contact_phone ?? ""}
                  onChange={(e) =>
                    setAnswers((a) => ({
                      ...a,
                      contact_phone: e.target.value,
                    }))
                  }
                />
                <Input
                  type="email"
                  placeholder="Adresse email"
                  value={answers.contact_email ?? ""}
                  onChange={(e) =>
                    setAnswers((a) => ({
                      ...a,
                      contact_email: e.target.value,
                    }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && contactValid) submitText();
                  }}
                />
                <button
                  disabled={!contactValid}
                  onClick={submitText}
                  className={cn(buttonVariants(), "w-full disabled:opacity-40")}
                >
                  Continuer
                  <ArrowRight className="ml-1 h-4 w-4" />
                </button>
              </div>
            )}

            {step > 0 && (
              <button
                onClick={goBack}
                className="flex items-center gap-1 self-start text-xs text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Retour
              </button>
            )}
          </>
        )}

        {outcome === "accepted" && (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
              <CheckCircle2 className="h-6 w-6" />
            </span>
            <DialogTitle className="text-lg">
              Votre projet correspond à ce que nous proposons
            </DialogTitle>
            <DialogDescription>
              Réservez un appel stratégique gratuit pour qu&apos;on affine
              votre devis pour {service.title}.
            </DialogDescription>
            <a
              href={buildCalendlyUrl(
                answers.contact_name ?? "",
                answers.contact_email ?? "",
                answers.contact_phone ?? ""
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }), "mt-2 w-full")}
            >
              {submitting && <Loader2 className="mr-1 h-4 w-4 animate-spin" />}
              Réserver mon appel
              <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </div>
        )}

        {outcome === "rejected" && (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/15 text-destructive">
              <XCircle className="h-6 w-6" />
            </span>
            <DialogTitle className="text-lg">
              Désolé, on ne peut pas vous aider pour le moment
            </DialogTitle>
            <DialogDescription>
              Avec un budget en dessous de 10 000 DA, on ne pourra pas vous
              livrer un travail à la hauteur de nos standards. N&apos;hésitez
              pas à revenir vers nous quand votre budget aura évolué.
            </DialogDescription>
            <button
              onClick={goBack}
              className={cn(buttonVariants({ variant: "outline" }), "mt-2 w-full")}
            >
              <ArrowLeft className="mr-1 h-4 w-4" />
              Retour
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
