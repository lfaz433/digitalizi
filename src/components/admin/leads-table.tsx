"use client";

import { useMemo, useState, useTransition } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Lead, LeadStatus } from "@/lib/lead-types";
import { LEAD_STATUS_LABELS } from "@/lib/lead-types";
import {
  updateLeadStatusAction,
  updateLeadNotesAction,
} from "@/lib/actions/leads";
import { ChevronRight, Loader2, Search } from "lucide-react";

type Filter = "all" | "accepted" | "rejected";

const STATUS_STYLES: Record<LeadStatus, string> = {
  new: "bg-muted text-foreground",
  contacted: "bg-chart-2/15 text-chart-2",
  qualified: "bg-chart-4/15 text-chart-4",
  won: "bg-primary/15 text-primary",
  lost: "bg-destructive/15 text-destructive",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StatusSelect({ lead }: { lead: Lead }) {
  const [status, setStatus] = useState(lead.status);
  const [pending, startTransition] = useTransition();

  return (
    <select
      value={status}
      disabled={pending}
      onClick={(e) => e.stopPropagation()}
      onChange={(e) => {
        const next = e.target.value as LeadStatus;
        setStatus(next);
        startTransition(async () => {
          await updateLeadStatusAction(lead.id, next);
        });
      }}
      className={cn(
        "rounded-full border-none px-2 py-1 text-xs font-medium outline-none",
        STATUS_STYLES[status]
      )}
    >
      {Object.entries(LEAD_STATUS_LABELS).map(([value, label]) => (
        <option key={value} value={value} className="bg-card text-foreground">
          {label}
        </option>
      ))}
    </select>
  );
}

function NotesEditor({ lead }: { lead: Lead }) {
  const [notes, setNotes] = useState(lead.notes);
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function handleSave() {
    startTransition(async () => {
      await updateLeadNotesAction(lead.id, notes);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    });
  }

  return (
    <div className="flex flex-col gap-2 border-t border-border pt-3">
      <p className="text-xs text-muted-foreground">Notes internes</p>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Ajouter une note sur ce lead..."
        rows={3}
        className="w-full rounded-lg border border-border bg-background p-2.5 text-sm outline-none focus:border-primary"
      />
      <button
        onClick={handleSave}
        disabled={pending}
        className={cn(buttonVariants({ size: "sm", variant: "outline" }), "self-end")}
      >
        {pending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
        {saved ? "Enregistré" : "Enregistrer"}
      </button>
    </div>
  );
}

export function LeadsTable({ leads }: { leads: Lead[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Lead | null>(null);

  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      if (filter !== "all" && lead.outcome !== filter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.service.toLowerCase().includes(q)
      );
    });
  }, [leads, filter, query]);

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1.5">
          {(["all", "accepted", "rejected"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border border-border px-3 py-1.5 text-xs font-medium transition-colors",
                filter === f
                  ? "border-primary bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f === "all" ? "Tous" : f === "accepted" ? "Qualifiés" : "Refusés"}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher un lead..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Nom</TableHead>
            <TableHead>Service</TableHead>
            <TableHead>Téléphone</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Budget</TableHead>
            <TableHead>Statut CRM</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={8}
                className="py-10 text-center text-muted-foreground"
              >
                Aucun lead pour le moment.
              </TableCell>
            </TableRow>
          )}
          {filtered.map((lead) => (
            <TableRow
              key={lead.id}
              className="cursor-pointer"
              onClick={() => setSelected(lead)}
            >
              <TableCell className="text-muted-foreground">
                {formatDate(lead.createdAt)}
              </TableCell>
              <TableCell className="font-medium">{lead.name}</TableCell>
              <TableCell>{lead.service}</TableCell>
              <TableCell className="text-muted-foreground">
                {lead.phone}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {lead.email}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {lead.budget}
              </TableCell>
              <TableCell>
                <StatusSelect lead={lead} />
              </TableCell>
              <TableCell>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(lead);
                  }}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" })
                  )}
                >
                  Voir plus
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <p className="text-xs font-medium text-primary">
                  {selected.service} · {formatDate(selected.createdAt)}
                </p>
                <DialogTitle className="text-lg">{selected.name}</DialogTitle>
                <DialogDescription>
                  {selected.phone} · {selected.email}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  className={cn(
                    selected.outcome === "accepted"
                      ? "bg-primary/15 text-primary"
                      : "bg-destructive/15 text-destructive"
                  )}
                >
                  {selected.outcome === "accepted" ? "Qualifié" : "Refusé"}
                </Badge>
                <Badge variant="outline">{selected.budget}</Badge>
                <StatusSelect lead={selected} />
              </div>

              <div className="flex flex-col gap-2.5 border-t border-border pt-3">
                {selected.answers.map((a) => (
                  <div key={a.question}>
                    <p className="text-xs text-muted-foreground">
                      {a.question}
                    </p>
                    <p className="text-sm">{a.answer}</p>
                  </div>
                ))}
              </div>

              <NotesEditor lead={selected} />
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
