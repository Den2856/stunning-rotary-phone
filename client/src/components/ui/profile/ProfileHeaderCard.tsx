export type Profile = {
  _id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  location?: string;
  mobile?: string;
  social?: { twitter?: string; dribbble?: string; behance?: string };
  settings: any;
};

export default function ProfileHeaderCard({ profile }: { profile: Profile | null }) {
  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4">
      {!profile ? (
        <div className="h-20 animate-pulse rounded-xl bg-white/5" />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={profile.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(profile.name)}`}
              className="h-14 w-14 rounded-xl"
            />
            <div className="min-w-0">
              <div className="truncate text-base font-semibold text-foreground-h">{profile.name}</div>
              <div className="truncate text-sm text-foreground-d/80">{profile.email}</div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 text-xs">
            <button className="rounded-full border border-white/15 px-3 py-1 text-foreground-h hover:bg-white/10">Overview</button>
            <button className="rounded-full border border-white/15 px-3 py-1 text-foreground-h hover:bg-white/10">Teams</button>
            <button className="rounded-full border border-white/15 px-3 py-1 text-foreground-h hover:bg-white/10">Projects</button>
          </div>
        </div>
      )}
    </section>
  );
}
