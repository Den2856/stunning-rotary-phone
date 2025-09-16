export type ProfileSettings = {
  emailOnFollow: boolean;
  emailOnPostAnswer: boolean;
  emailOnMention: boolean;
  newLaunches: boolean;
  monthlyUpdates: boolean;
  subscribeNewsletter: boolean;
};

export default function SettingsCard({
  settings,
  onToggle,
}: {
  settings: ProfileSettings | null;
  onToggle: (key: keyof ProfileSettings, value: boolean) => void;
}) {
  const Row = ({
    label,
    k,
  }: {
    label: string;
    k: keyof ProfileSettings;
  }) => (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-foreground-h">{label}</span>
      <label className="inline-flex cursor-pointer items-center">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={settings ? settings[k] === true : false}
          onChange={(e) => onToggle(k, e.target.checked)} // Сохраняем независимость переключателей
        />
        <span className="h-5 w-9 top-1 rounded-full bg-white/10 after:ml-0.5 after:block after:h-4 after:w-4 after:translate-x-0 after:rounded-full after:bg-white after:top-[2px] after:relative after:transition peer-checked:bg-[var(--accent,var(--positive,#34d399))] peer-checked:after:translate-x-[18px]" />
      </label>
    </div>
  );

  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4">
      <h3 className="mb-2 text-sm font-semibold text-foreground-h">Platform Settings</h3>
      {!settings ? (
        <div className="h-56 animate-pulse rounded-xl bg-indigo-300" />
      ) : (
        <>
          <div className="text-[11px] uppercase tracking-wide text-foreground-d/70">Account</div>
          <Row label="Email me when someone follows me" k="emailOnFollow" />
          <Row label="Email me when someone answers on my post" k="emailOnPostAnswer" />
          <Row label="Email me when someone mentions me" k="emailOnMention" />

          <div className="mt-3 text-[11px] uppercase tracking-wide text-foreground-d/70">Application</div>
          <Row label="New launches and projects" k="newLaunches" />
          <Row label="Monthly product updates" k="monthlyUpdates" />
          <Row label="Subscribe to newsletter" k="subscribeNewsletter" />
        </>
      )}
    </section>
  );
}
