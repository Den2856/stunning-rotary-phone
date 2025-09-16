export type Conversation = {
  _id: string;
  fromName: string;
  fromAvatar?: string;
  preview: string;
  createdAt: string;
};

export default function ConversationsCard({ items }: { items: Conversation[] | null }) {
  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] p-4">
      <h3 className="mb-2 text-sm font-semibold text-foreground-h">Conversations</h3>
      {!items ? (
        <div className="h-56 animate-pulse rounded-xl bg-white/5" />
      ) : (
        <ul className="space-y-3">
          {items.map((c) => (
            <li key={c._id} className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <img
                  src={`avatars/${c.fromAvatar}`}
                  className="h-9 w-9 rounded-full"
                />
                <div className="leading-tight">
                  <div className="text-sm font-medium text-foreground-h">{c.fromName}</div>
                  <div className="text-xs text-foreground-d/80">{c.preview}</div>
                </div>
              </div>
              <button className="rounded-full border border-white/15 px-2 py-1 text-[11px] text-foreground-h hover:bg-white/10">REPLY</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
