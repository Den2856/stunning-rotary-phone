import { type Profile } from "./ProfileHeaderCard";

export default function ProfileInfoCard({ profile }: { profile: Profile | null }) {
  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4">
      <h3 className="mb-2 text-sm font-semibold text-foreground-h">Profile Information</h3>
      {!profile ? (
        <div className="h-56 animate-pulse rounded-xl bg-white/5" />
      ) : (
        <div className="space-y-3 text-sm">
          <p className="text-foreground-d/80">
            Hi, I’m {profile.name}. If you can’t decide, the answer is no. If two equally difficult paths, choose the one
            more painful in the short term (pain avoidance is creating an illusion of equality).
          </p>
          <div className="grid grid-cols-2 gap-3 max-[360px]:grid-cols-1">
            <Info label="Full Name" value={profile.name} />
            <Info label="Mobile" value={profile.mobile || "(—)"} />
            <Info label="Email" value={profile.email} />
            <Info label="Location" value={profile.location || "—"} />
            <Info label="Social Media" value={[profile.social?.twitter, profile.social?.dribbble, profile.social?.behance].filter(Boolean).join(" · ") || "—"} />
          </div>
        </div>
      )}
    </section>
  );
}

const Info = ({ label, value }: { label: string; value: string }) => (
  <div>
    <div className="text-[11px] uppercase tracking-wide text-foreground-d/70">{label}</div>
    <div className="font-medium text-foreground-h">{value}</div>
  </div>
);
