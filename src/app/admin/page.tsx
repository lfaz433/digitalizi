import { getLeads } from "@/lib/lead-store";
import { LeadsTable } from "@/components/admin/leads-table";
import { LogoutButton } from "@/components/admin/logout-button";
import {
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const leads = await getLeads();

  const total = leads.length;
  const accepted = leads.filter((l) => l.outcome === "accepted").length;
  const rejected = leads.filter((l) => l.outcome === "rejected").length;
  const conversion = total > 0 ? Math.round((accepted / total) * 100) : 0;

  const stats = [
    { label: "Total leads", value: total, icon: Users },
    { label: "Acceptés", value: accepted, icon: CheckCircle2 },
    { label: "Refusés", value: rejected, icon: XCircle },
    { label: "Taux de conversion", value: `${conversion}%`, icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </span>
            Digitalizi OS
            <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-xs font-normal text-muted-foreground">
              Admin
            </span>
          </div>
          <LogoutButton />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Leads &amp; demandes de devis
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Toutes les demandes reçues via le formulaire de qualification du
          site.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <s.icon className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-bold">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <LeadsTable leads={leads} />
        </div>
      </main>
    </div>
  );
}
