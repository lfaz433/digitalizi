"use client";

import { useRef, useState, useTransition } from "react";
import Image from "next/image";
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
  uploadPortfolioImageAction,
  type PortfolioItemInput,
} from "@/lib/actions/content";
import {
  ImagePlus,
  Link2,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";

const CATEGORIES = [
  { value: "sites", label: "Sites réalisés" },
  { value: "ads", label: "Publicités" },
  { value: "design", label: "Créations graphiques" },
  { value: "resultats", label: "Résultats clients" },
];

const emptyForm: PortfolioItemInput = {
  category: "sites",
  title: "",
  imageUrl: null,
  projectUrl: null,
  position: 0,
  active: true,
};

export function PortfolioEditor({ items }: { items: PortfolioItemRow[] }) {
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PortfolioItemInput>(emptyForm);
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  function openCreate(category: string) {
    setEditingId(null);
    setForm({ ...emptyForm, category, position: items.length });
    setUploadError("");
    setOpen(true);
  }

  function openEdit(item: PortfolioItemRow) {
    setEditingId(item.id);
    setForm({
      category: item.category,
      title: item.title,
      imageUrl: item.imageUrl,
      projectUrl: item.projectUrl,
      position: item.position,
      active: item.active,
    });
    setUploadError("");
    setOpen(true);
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadError("");
    setUploading(true);
    const data = new FormData();
    data.set("file", file);
    const result = await uploadPortfolioImageAction(data);
    setUploading(false);

    if (result.error) {
      setUploadError(result.error);
      return;
    }
    setForm((f) => ({ ...f, imageUrl: result.url ?? null }));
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
        créations, résultats). Ajoute une image pour afficher une miniature
        sur le site ; sans image, la carte reste en mode texte simple.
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
                    className="flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2"
                  >
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt=""
                        width={36}
                        height={36}
                        className="h-9 w-9 shrink-0 rounded-md object-cover"
                      />
                    ) : (
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                        <ImagePlus className="h-4 w-4" />
                      </span>
                    )}
                    <span className="flex-1 truncate text-sm">{item.title}</span>
                    <div className="flex shrink-0 gap-1">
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

            <div>
              <p className="mb-1.5 text-xs text-muted-foreground">
                Image (optionnelle — affichée en miniature sur le site)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="hidden"
                onChange={handleFileSelect}
              />

              {form.imageUrl ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border">
                  <Image
                    src={form.imageUrl}
                    alt=""
                    fill
                    sizes="400px"
                    className="object-cover"
                  />
                  <button
                    onClick={() => setForm((f) => ({ ...f, imageUrl: null }))}
                    className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-background/90 text-foreground shadow"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  {uploading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/70">
                      <Loader2 className="h-5 w-5 animate-spin" />
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-60"
                >
                  {uploading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      <ImagePlus className="h-5 w-5" />
                      Cliquer pour choisir une image
                    </>
                  )}
                </button>
              )}
              {uploadError && (
                <p className="mt-1.5 text-xs text-destructive">{uploadError}</p>
              )}
            </div>

            <div className="relative">
              <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Lien du projet (https://...)"
                value={form.projectUrl ?? ""}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    projectUrl: e.target.value || null,
                  }))
                }
                className="pl-9"
              />
            </div>

            <button
              onClick={handleSave}
              disabled={pending || uploading || !form.title.trim()}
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
