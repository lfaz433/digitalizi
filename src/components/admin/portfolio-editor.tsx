"use client";

import { useState, useTransition } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PortfolioItemRow } from "@/lib/content-store";
import {
  createPortfolioItemAction,
  updatePortfolioItemAction,
  deletePortfolioItemAction,
  type PortfolioItemInput,
} from "@/lib/actions/content";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";

const CATEGORIES = [
  { value: "sites", label: "Sites réalisés" },
  { value: "ads", label: "Publicités" },
  { value: "design", label: "Créations graphiques" },
  { value: "resultats", label: "Résultats clients" },
];

const emptyForm: PortfolioItemInput = {
  category: "sites",
  title: "",
  position: 0,
  active: true,
};

export function PortfolioEditor({ items }: { items: PortfolioItemRow[] }) {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PortfolioItemInput>(emptyForm);
  const [pending, startTransition] = useTransition();

  function openCreate(category: string) {
    setEditingId(null);
    setForm({ ...emptyForm, category, position: items.length });
    setOpen(true);
  }

  function openEdit(item: PortfolioItemRow) {
    setEditingId(item.id);
    setForm({
      category: item.category,
      title: item.title,
      position: item.position,
      active: item.active,
    });
    setOpen(true);
  }

  function handleSave() {
    startTransition(async () => {
      if (editingId) {
        await updatePortfolioItemAction(editingId, form);
      } else {
        await createPortfolioItemAction(form);
      }
      setOpen(false);
    });
  }

  function handleDelete(id: string) {
    if (!confirm("Supprimer cette réalisation ?")) return;
    startTransition(async () => {
      await deletePortfolioItemAction(id);
    });
  }

  return (
    <div>
      <h2 className="text-lg font-semibold">Réalisations</h2>
      <p className="text-sm text-muted-foreground">
        Le contenu des onglets &quot;Nos réalisations&quot; (sites, publicités,
        créations, résultats).
      </p>

      <div className="mt-4 flex flex-col gap-6">
        {CATEGORIES.map((cat) => {
          const catItems = items.filter((i) => i.category === cat.value);
          return (
            <div key={cat.value}>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-muted-foreground">
                  {cat.label}
                </h3>
                <button
                  onClick={() => openCreate(cat.value)}
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Ajouter
                </button>
              </div>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {catItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2"
                  >
                    <span className="text-sm">{item.title}</span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => openEdit(item)}
                        className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
                      >
                        <Trash2 className="h-3.5 w-3.5 text-destructive" />
                      </button>
                    </div>
                  </div>
                ))}
                {catItems.length === 0 && (
                  <p className="text-sm text-muted-foreground">Aucun élément.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Modifier la réalisation" : "Nouvelle réalisation"}
            </DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-3">
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>

            <Input
              placeholder="Titre (ex: Restaurant Le Comptoir)"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            />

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
