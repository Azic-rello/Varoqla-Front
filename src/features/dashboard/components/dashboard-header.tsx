import { Bell, Menu, Search } from "lucide-react";
import { useLocation } from "react-router";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ROLE_NAVIGATION } from "@/config/role-navigation";
import { ROLE_LABELS } from "@/features/auth/types/auth.types";
import { useAuthStore } from "@/features/auth/store/auth.store";

interface DashboardHeaderProps {
  onOpenMenu: () => void;
}

export function DashboardHeader({ onOpenMenu }: DashboardHeaderProps) {
  const user = useAuthStore((state) => state.user);
  const location = useLocation();

  if (!user) return null;

  const currentItem = ROLE_NAVIGATION[user.role]
    .flatMap((section) => section.items)
    .find((item) =>
      item.url === "/app"
        ? location.pathname === "/app"
        : location.pathname.startsWith(item.url),
    );

  return (
    <header className="sticky top-0 z-30 flex h-[78px] shrink-0 items-center gap-3 border-b border-[var(--line)]/75 bg-[var(--paper)]/88 px-4 backdrop-blur-xl sm:px-6">
      <Button
        variant="outline"
        size="icon"
        onClick={onOpenMenu}
        className="lg:hidden"
        aria-label="Navigatsiyani ochish"
      >
        <Menu />
      </Button>

      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-[var(--ink)] sm:text-base">
          {currentItem?.title ?? "Varaqla"}
        </p>
        <p className="hidden text-xs text-[var(--muted)] sm:block">
          {ROLE_LABELS[user.role]} ish maydoni
        </p>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute top-2.5 left-3 size-4 text-[var(--muted)]" />
          <input
            aria-label="Tezkor qidiruv"
            placeholder="Tezkor qidiruv"
            className="h-10 w-56 rounded-xl border border-[var(--line)] bg-white/65 pr-3 pl-9 text-sm outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--forest)] focus:ring-4 focus:ring-[color:var(--ring)]"
          />
        </div>
        <Button
          variant="outline"
          size="icon"
          aria-label="Bildirishnomalar"
          className="relative"
        >
          <Bell />
          <span className="absolute top-2 right-2 size-1.5 rounded-full bg-[var(--gold-dark)]" />
        </Button>
        <Badge variant="success" className="hidden sm:inline-flex">
          Faol
        </Badge>
      </div>
    </header>
  );
}
