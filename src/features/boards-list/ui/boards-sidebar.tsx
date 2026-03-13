import { cn } from "@/shared/lib/utils";
import { ROUTES } from "@/shared/model/routes";
import { Clock, LayoutGrid, Star } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Все доски", path: ROUTES.BOARDS, icon: LayoutGrid },
  { label: "Избранные", path: ROUTES.FAVORITE_BOARDS, icon: Star },
  { label: "Последние", path: ROUTES.RECENT_BOARDS, icon: Clock },
];

export function BoardsSidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 border-r border-border/40 bg-card p-4">
      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:scale-105",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
