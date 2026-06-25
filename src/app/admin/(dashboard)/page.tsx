import { getLeads } from "@/lib/lead-store";
import { LeadsTable } from "@/components/admin/leads-table";
import { CheckCircle2, TrendingUp, Users, XCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const leads = await getLeads();

  const total = leads.length;
  const accepted = leads.filter((l) => l.outcome === "accepted").length;
  const won = leads.filter((l) => l.status === "won").length;
  const lost = leads.filter((l) => l.status === "lost").length;
  const conversion = total > 0 ? Math.round((accepted / total) * 100) : 0;

  const stats = [
    { label: "Total leads", value: total, icon: Users },
    { label: "Qualifiés (budget OK)", value: accepted, icon: CheckCircle2 },
    { label: "Gagnés", value: won, icon: CheckCircle2 },
    { label: "Perdus", value: lost, icon: XCircle },
    { label: "Taux de qualification", value: `${conversion}%`, icon: TrendingUp },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight">
        Leads &amp; demandes de devis
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Toutes les demandes reçues via le formulaire de qualification du site.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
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
    </>
  );
}
