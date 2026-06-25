import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 font-semibold">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          Digitalizi
        </a>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Digitalizi. Tous droits réservés.
        </p>
        <a
          href="mailto:contact@digitalizi.pro"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          contact@digitalizi.pro
        </a>
      </div>
    </footer>
  );
}
