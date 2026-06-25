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
import type { PricingPlanRow } from "@/lib/content-store";
import {
  createPricingPlanAction,
  updatePricingPlanAction,
  deletePricingPlanAction,
  type PricingPlanInput,
} from "@/lib/actions/content";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";

const emptyForm: PricingPlanInput = {
  name: "",
  priceLabel: "",
  delayLabel: "",
  description: "",
  features: [],
  highlighted: false,
  position: 0,
  active: true,
};

export function PricingEditor({ plans }: { plans: PricingPlanRow[] }) {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PricingPlanInput>(emptyForm);
  const [featuresText, setFeaturesText] = useState("");
  const [pending, startTransition] = useTransition();

  function openCreate() {
    setEditingId(null);
    setForm({ ...emptyForm, position: plans.length });
    setFeaturesText("");
    setOpen(true);
  }

  function openEdit(p: PricingPlanRow) {
    setEditingId(p.id);
    setForm({
      name: p.name,
      priceLabel: p.priceLabel,
      delayLabel: p.delayLabel,
      description: p.description,
      features: p.features as string[],
      highlighted: p.highlighted,
      position: p.position,
      active: p.active,
    });
    setFeaturesText((p.features as string[]).join("\n"));
    setOpen(true);
  }

  function handleSave() {
    const features = featuresText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const payload: PricingPlanInput = { ...form, features };

    startTransition(async () => {
      if (editingId) {
        await updatePricingPlanAction(editingId, payload);
      } else {
        await createPricingPlanAction(payload);
      }
      setOpen(false);
    });
  }

  function handleDelete(id: string) {
    if (!confirm("Supprimer ce package ?")) return;
    startTransition(async () => {
      await deletePricingPlanAction(id);
    });
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Packages</h2>
          <p className="text-sm text-muted-foreground">
            Les offres affichées dans &quot;Des packages clairs, sans surprise&quot;.
          </p>
        </div>
        <button onClick={openCreate} className={cn(buttonVariants({ size: "sm" }))}>
          <Plus className="h-4 w-4" />
          Ajouter
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {plans.map((p) => (
          <div key={p.id} className="rounded-xl border border-border bg-background p-4">
            <div className="flex items-start justify-between">
              <p className="font-medium">{p.name}</p>
              <div className="flex gap-1">
                <button
                  onClick={() => openEdit(p)}
                  className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
                >
                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                </button>
              </div>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{p.priceLabel}</p>
            <p className="text-xs text-muted-foreground">{p.delayLabel}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {p.highlighted && <Badge>Mis en avant</Badge>}
              {!p.active && <Badge variant="outline">Masqué</Badge>}
            </div>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Modifier le package" : "Nouveau package"}
            </DialogTitle>
          </DialogHeader>

          <div className="flex max-h-[70vh] flex-col gap-3 overflow-y-auto">
            <Input
              placeholder="Nom (ex: Growth)"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <Input
              placeholder="Prix (ex: À partir de 95 000 DA)"
              value={form.priceLabel}
              onChange={(e) =>
                setForm((f) => ({ ...f, priceLabel: e.target.value }))
              }
            />
            <Input
              placeholder="Délai (ex: Livraison : 18 jours)"
              value={form.delayLabel}
              onChange={(e) =>
                setForm((f) => ({ ...f, delayLabel: e.target.value }))
              }
            />
            <Input
              placeholder="Description courte"
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
            />
            <textarea
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              placeholder={"Une ligne par fonctionnalité incluse"}
              rows={5}
              className="rounded-lg border border-border bg-background p-2.5 text-sm outline-none focus:border-primary"
            />

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.highlighted}
                onChange={(e) =>
                  setForm((f) => ({ ...f, highlighted: e.target.checked }))
                }
              />
              Mettre en avant (&quot;Le plus choisi&quot;)
            </label>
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
              disabled={pending || !form.name.trim()}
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
