import { Fragment } from "react";
import {
  HomeIcon,
  ChartBarIcon,
  UsersIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

type UserLite = { name?: string; email?: string } | null;

type SidebarProps = {
  open: boolean;
  onClose: () => void;
  dark: boolean;
  onToggleTheme: () => void;
  user: UserLite;
  initials: string;
  onLogout?: () => void;
};

export default function Sidebar({
  open,
  onClose,
  dark,
  onToggleTheme,
}: SidebarProps) {
  return (
    <Fragment>
      {open && (
        <button
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 sm:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={[
          "fixed left-0 z-50 top-16 h-[calc(100dvh-4rem)]  overflow-hidden",
          "w-[min(92vw,320px)] sm:w-64",
          "bg-blue dark:bg-blue",
          "border-r border-outline-default/40",
          "transition-transform duration-300 will-change-transform",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        style={{
          paddingTop: "max(env(safe-area-inset-top), 16px)",
          paddingBottom: "max(env(safe-area-inset-bottom), 16px)",
        }}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col">
          <nav className="flex-1 overflow-y-auto px-2">
            <ul className="space-y-1">
              <NavItem icon={<HomeIcon className="h-5 w-5" />} label="Dashboard" href="/" />
              <NavItem icon={<ChartBarIcon className="h-5 w-5" />} label="Insight" href="/insight" />
              <NavItem icon={<UsersIcon className="h-5 w-5" />} label="Billing" href="/billing" />
            </ul>
          </nav>

          <div className="px-3 pt-3">
            <div className="flex items-center gap-2 rounded-2xl bg-black/10 p-1">
              <button
                type="button"
                onClick={() => !dark && onToggleTheme()}
                className={`flex w-1/2 items-center justify-center gap-1 rounded-xl px-3 py-1.5 text-xs ${
                  !dark ? "bg-white/15 text-foreground-h" : "text-foreground-d/80"
                }`}
              >
                <SunIcon className="h-4 w-4" />
                Light
              </button>
              <button
                type="button"
                onClick={() => dark && onToggleTheme()}
                className={`flex w-1/2 items-center justify-center gap-1 rounded-xl px-3 py-1.5 text-xs ${
                  dark ? "bg-white/15 text-foreground-h" : "text-foreground-d/80"
                }`}
              >
                <MoonIcon className="h-4 w-4" />
                Dark
              </button>
            </div>
          </div>
        </div>
      </aside>
    </Fragment>
  );
}

function NavItem({
  icon,
  label,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
}) {
  return (
    <Link
      to={href}
      className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground-l hover:bg-white/5"
    >
      <span className="opacity-90">{icon}</span>
      <span className="truncate">{label}</span>
    </Link>
  );
}
