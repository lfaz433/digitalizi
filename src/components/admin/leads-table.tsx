"use client";

import { useMemo, useState } from "react";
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
import { cn } from "@/lib/utils";
import type { Lead } from "@/lib/lead-types";
import { Search } from "lucide-react";

type Filter = "all" | "accepted" | "rejected";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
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
              {f === "all" ? "Tous" : f === "accepted" ? "Acceptés" : "Refusés"}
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
            <TableHead>Statut</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={7}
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
                <Badge
                  className={cn(
                    lead.outcome === "accepted"
                      ? "bg-primary/15 text-primary"
                      : "bg-destructive/15 text-destructive"
                  )}
                >
                  {lead.outcome === "accepted" ? "Accepté" : "Refusé"}
                </Badge>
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

              <div className="flex flex-wrap gap-2">
                <Badge
                  className={cn(
                    selected.outcome === "accepted"
                      ? "bg-primary/15 text-primary"
                      : "bg-destructive/15 text-destructive"
                  )}
                >
                  {selected.outcome === "accepted" ? "Accepté" : "Refusé"}
                </Badge>
                <Badge variant="outline">{selected.budget}</Badge>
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
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
