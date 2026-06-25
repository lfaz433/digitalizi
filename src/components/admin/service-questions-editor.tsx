"use client";

import { useState, useTransition } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ServiceQuestionRow } from "@/lib/content-store";
import {
  createServiceQuestionAction,
  updateServiceQuestionAction,
  deleteServiceQuestionAction,
  type ServiceQuestionInput,
} from "@/lib/actions/content";
import { ListChecks, Loader2, Pencil, Plus, Trash2 } from "lucide-react";

function emptyForm(serviceId: string, position: number): ServiceQuestionInput {
  return {
    serviceId,
    label: "",
    type: "text",
    options: [],
    placeholder: "",
    position,
  };
}

export function ServiceQuestionsEditor({
  serviceId,
  serviceTitle,
  questions,
}: {
  serviceId: string;
  serviceTitle: string;
  questions: ServiceQuestionRow[];
}) {
  const [listOpen, setListOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ServiceQuestionInput>(
    emptyForm(serviceId, questions.length)
  );
  const [optionsText, setOptionsText] = useState("");
  const [pending, startTransition] = useTransition();

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm(serviceId, questions.length));
    setOptionsText("");
    setFormOpen(true);
  }

  function openEdit(q: ServiceQuestionRow) {
    setEditingId(q.id);
    setForm({
      serviceId,
      label: q.label,
      type: q.type as "choice" | "text",
      options: q.options as string[],
      placeholder: q.placeholder,
      position: q.position,
    });
    setOptionsText((q.options as string[]).join("\n"));
    setFormOpen(true);
  }

  function handleSave() {
    const options = optionsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const payload: ServiceQuestionInput = { ...form, options };

    startTransition(async () => {
      if (editingId) {
        await updateServiceQuestionAction(editingId, payload);
      } else {
        await createServiceQuestionAction(payload);
      }
      setFormOpen(false);
    });
  }

  function handleDelete(id: string) {
    if (!confirm("Supprimer cette question ?")) return;
    startTransition(async () => {
      await deleteServiceQuestionAction(id);
    });
  }

  return (
    <Dialog open={listOpen} onOpenChange={setListOpen}>
      <DialogTrigger
        className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-2 w-full")}
      >
        <ListChecks className="h-3.5 w-3.5" />
        Questions du formulaire ({questions.length})
      </DialogTrigger>

      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Questions — {serviceTitle}</DialogTitle>
          <DialogDescription>
            Ces questions s&apos;affichent dans le formulaire de qualification
            quand un prospect clique sur &quot;Démarrer&quot; pour ce service,
            avant les coordonnées et le budget.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2">
          {questions.map((q) => (
            <div
              key={q.id}
              className="flex items-start justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2"
            >
              <div>
                <p className="text-sm font-medium">{q.label}</p>
                <p className="text-xs text-muted-foreground">
                  {q.type === "choice"
                    ? (q.options as string[]).join(" / ")
                    : `Texte libre${q.placeholder ? ` — ${q.placeholder}` : ""}`}
                </p>
              </div>
              <div className="flex shrink-0 gap-1">
                <button
                  onClick={() => openEdit(q)}
                  className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(q.id)}
                  className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
                >
                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                </button>
              </div>
            </div>
          ))}
          {questions.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Aucune question — le formulaire ne demandera que les
              coordonnées et le budget.
            </p>
          )}
        </div>

        <button onClick={openCreate} className={cn(buttonVariants({ size: "sm" }))}>
          <Plus className="h-4 w-4" />
          Ajouter une question
        </button>

        <Dialog open={formOpen} onOpenChange={setFormOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingId ? "Modifier la question" : "Nouvelle question"}
              </DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-3">
              <Input
                placeholder="Intitulé de la question"
                value={form.label}
                onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
              />

              <select
                value={form.type}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    type: e.target.value as "choice" | "text",
                  }))
                }
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
              >
                <option value="text">Réponse libre (texte)</option>
                <option value="choice">Choix parmi des options</option>
              </select>

              {form.type === "choice" ? (
                <textarea
                  value={optionsText}
                  onChange={(e) => setOptionsText(e.target.value)}
                  placeholder={"Une option par ligne"}
                  rows={4}
                  className="rounded-lg border border-border bg-background p-2.5 text-sm outline-none focus:border-primary"
                />
              ) : (
                <Input
                  placeholder="Placeholder (ex: Ex : bleu et blanc...)"
                  value={form.placeholder}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, placeholder: e.target.value }))
                  }
                />
              )}

              <button
                onClick={handleSave}
                disabled={pending || !form.label.trim()}
                className={cn(buttonVariants(), "w-full disabled:opacity-40")}
              >
                {pending && <Loader2 className="h-4 w-4 animate-spin" />}
                Enregistrer
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </DialogContent>
    </Dialog>
  );
}
