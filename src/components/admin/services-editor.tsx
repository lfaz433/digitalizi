"use client";

import { useState, useTransition } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ICON_OPTIONS, getIcon } from "@/components/site/icon-map";
import type { ServiceRow, ServiceQuestionRow } from "@/lib/content-store";
import {
  createServiceAction,
  updateServiceAction,
  deleteServiceAction,
  type ServiceInput,
} from "@/lib/actions/content";
import { ServiceQuestionsEditor } from "@/components/admin/service-questions-editor";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";

const emptyForm: ServiceInput = {
  title: "",
  icon: "sparkles",
  items: [],
  position: 0,
  active: true,
};

export function ServicesEditor({
  services,
  questions,
}: {
  services: ServiceRow[];
  questions: ServiceQuestionRow[];
}) {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ServiceInput>(emptyForm);
  const [itemsText, setItemsText] = useState("");
  const [pending, startTransition] = useTransition();

  function openCreate() {
    setEditingId(null);
    setForm({ ...emptyForm, position: services.length });
    setItemsText("");
    setOpen(true);
  }

  function openEdit(s: ServiceRow) {
    setEditingId(s.id);
    setForm({
      title: s.title,
      icon: s.icon,
      items: s.items as string[],
      position: s.position,
      active: s.active,
    });
    setItemsText((s.items as string[]).join("\n"));
    setOpen(true);
  }

  function handleSave() {
    const items = itemsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const payload: ServiceInput = { ...form, items };

    startTransition(async () => {
      if (editingId) {
        await updateServiceAction(editingId, payload);
      } else {
        await createServiceAction(payload);
      }
      setOpen(false);
    });
  }

  function handleDelete(id: string) {
    if (!confirm("Supprimer ce service ?")) return;
    startTransition(async () => {
      await deleteServiceAction(id);
    });
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Services</h2>
          <p className="text-sm text-muted-foreground">
            Les 4 piliers affichés dans la section &quot;Solution&quot; du site.
          </p>
        </div>
        <button onClick={openCreate} className={cn(buttonVariants({ size: "sm" }))}>
          <Plus className="h-4 w-4" />
          Ajouter
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {services.map((s) => {
          const Icon = getIcon(s.icon);
          const items = s.items as string[];
          return (
            <div
              key={s.id}
              className="rounded-xl border border-border bg-background p-4"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(s)}
                    className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(s.id)}
                    className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
                  >
                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                  </button>
                </div>
              </div>
              <p className="mt-2 font-medium">{s.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {items.join(" · ")}
              </p>
              {!s.active && (
                <Badge variant="outline" className="mt-2">
                  Masqué
                </Badge>
              )}
              <ServiceQuestionsEditor
                serviceId={s.id}
                serviceTitle={s.title}
                questions={questions.filter((q) => q.serviceId === s.id)}
              />
            </div>
          );
        })}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Modifier le service" : "Nouveau service"}
            </DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-3">
            <Input
              placeholder="Titre (ex: Branding)"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            />

            <select
              value={form.icon}
              onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))}
              className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
            >
              {ICON_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>

            <textarea
              value={itemsText}
              onChange={(e) => setItemsText(e.target.value)}
              placeholder={"Une ligne par élément, ex:\nLogo\nIdentité visuelle\nCharte graphique"}
              rows={4}
              className="rounded-lg border border-border bg-background p-2.5 text-sm outline-none focus:border-primary"
            />

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) =>
                  setForm((f) => ({ ...f, active: e.target.checked }))
                }
              />
              Visible sur le site
            </label>

            <button
              onClick={handleSave}
              disabled={pending || !form.title.trim()}
              className={cn(buttonVariants(), "w-full disabled:opacity-40")}
            >
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              Enregistrer
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
