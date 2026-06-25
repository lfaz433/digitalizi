"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { updateAccountAction } from "@/lib/actions/account";
import { Loader2 } from "lucide-react";
import type { CurrentAdmin } from "@/lib/current-admin";

export function AccountForm({ admin }: { admin: CurrentAdmin }) {
  const router = useRouter();
  const [name, setName] = useState(admin.name);
  const [email, setEmail] = useState(admin.email);
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleSave() {
    setError("");
    setSaved(false);
    startTransition(async () => {
      const result = await updateAccountAction({
        name,
        email,
        newPassword: newPassword || undefined,
      });
      if (result.error) {
        setError(result.error);
        return;
      }
      setNewPassword("");
      setSaved(true);
      router.refresh();
    });
  }

  return (
    <div className="max-w-md">
      <h2 className="text-lg font-semibold">Mon compte</h2>
      <p className="text-sm text-muted-foreground">
        Identifiants utilisés pour te connecter à Digitalizi OS.
      </p>

      <div className="mt-4 flex flex-col gap-3">
        <div>
          <label className="text-xs text-muted-foreground">Nom</label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="text-xs text-muted-foreground">Email</label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground">
            Nouveau mot de passe (laisser vide pour ne pas changer)
          </label>
          <Input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}
        {saved && <p className="text-sm text-primary">Compte mis à jour.</p>}

        <button
          onClick={handleSave}
          disabled={pending || !name.trim() || !email.trim()}
          className={cn(buttonVariants(), "w-full disabled:opacity-40")}
        >
          {pending && <Loader2 className="h-4 w-4 animate-spin" />}
          Enregistrer
        </button>
      </div>
    </div>
  );
}
