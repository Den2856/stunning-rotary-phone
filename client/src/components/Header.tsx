import { Bars3Icon, BellIcon } from "@heroicons/react/24/outline";
import axios from "axios";
import { useEffect, useMemo, useRef, useState } from "react";
import ProfileMenu from "./ui/ProfileMenu";
import { Link } from "react-router-dom";
import Sidebar from "../components/ui/SideBar";

export default function Header() {
  const [dark, setDark] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ name?: string; email?: string }>({});
  const [role, setRole] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const avatarRef = useRef<HTMLButtonElement>(null);

  const toggleSidebar = () => setIsSidebarOpen((v) => !v);

  const readToken = () =>
    localStorage.getItem("authToken") || localStorage.getItem("token") || "";

  const attachAuthHeader = () => {
    const t = readToken();
    if (t) axios.defaults.headers.common["Authorization"] = `Bearer ${t}`;
    else delete axios.defaults.headers.common["Authorization"];
  };

  const fetchUserData = async () => {
    try {
      attachAuthHeader();
      const { data } = await axios.get("/api/auth/me");
      setUser(data);
      setRole((data as any).role ?? null);
      setIsAuthenticated(true);
    } catch {
      setIsAuthenticated(false);
      setUser({});
      setRole(null);
    }
  };

  useEffect(() => {
    fetchUserData();
    const onStorage = (e: StorageEvent) => {
      if (e.key === "authToken" || e.key === "token") fetchUserData();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  const initials = useMemo(() => {
    if (!user?.name && !user?.email) return "U";
    const s = (user?.name || user?.email || "U").trim().split(" ");
    return ((s[0]?.[0] ?? "U") + (s[1]?.[0] ?? "")).toUpperCase();
  }, [user]);

  const handleLocalLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
    setIsAuthenticated(false);
    setUser({});
    setRole(null);
    setProfileOpen(false);
    setIsSidebarOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-outline-default/50 backdrop-blur bg-[rgba(14,20,27,0.6)] dark:bg-[rgba(14,20,27,0.9)] transition-all duration-300">
      <div className="mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 md:gap-6">
        {isAuthenticated && (
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-xl hover:bg-button.default/60 text-foreground-d dark:text-foreground-l transition-transform duration-200"
            aria-label="Toggle sidebar"
          >
            <Bars3Icon className="h-5 w-5" />
          </button>
        )}


        <Link to="/" className="ml-1 font-semibold text-lg text-foreground-h tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[var(--grad-from,#2B1B73)] to-[var(--grad-to,#0EA5E9)]">
            Admin
          </span>
          <span className="text-foreground-d dark:text-foreground-l">.Panel</span>
        </Link>

        <div className="flex items-center gap-4 ml-auto">
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-xl hover:bg-button.default/60 text-foreground-d dark:text-foreground-l transition-transform duration-200"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
          </button>

          <button
            className="relative p-2 rounded-xl hover:bg-button.default/60 text-foreground-d dark:text-foreground-l transition-transform duration-200"
            aria-label="Notifications"
          >
            <BellIcon className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent animate-pulse" />
          </button>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <button
                  ref={avatarRef}
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={profileOpen}
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="relative inline-flex items-center justify-center rounded-xl p-2 text-white outline-none transition hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br bg-foreground-l text-white text-xl font-bold shadow-inner">
                    {initials}
                  </span>
                </button>

                {profileOpen && (
                  <ProfileMenu
                    open={profileOpen}
                    anchorEl={avatarRef.current}
                    onClose={() => setProfileOpen(false)}
                    onLogout={handleLocalLogout}
                  />
                )}
              </>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg text-sm bg-gradient-to-br from-gradientFrom to-gradientTo text-white font-semibold hover:bg-opacity-80 transition"
              >
                Login
              </Link>
            )}
            {role && isAuthenticated && (
              <span className="hidden sm:block text-sm text-foreground-d dark:text-foreground-l">
                Role: {role}
              </span>
            )}
          </div>
        </div>
      </div>

      {isAuthenticated && (
        <Sidebar
          open={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          dark={dark}
          onToggleTheme={() => setDark((v) => !v)}
          user={user}
          initials={initials}
          onLogout={handleLocalLogout}
        />
      )}
    </header>
  );
}
