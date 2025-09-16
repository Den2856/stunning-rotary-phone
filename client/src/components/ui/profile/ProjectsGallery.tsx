import axios from "axios";
import { useState } from "react";

export type ProfileProject = {
  _id: string;
  title: string;
  subtitle?: string;
  coverUrl?: string;
  members?: string[];
};

export default function ProjectsGallery({
  projects,
  onCreated,
}: {
  projects: ProfileProject[] | null;
  onCreated: () => void;
}) {
  const [creating, setCreating] = useState(false);

  const create = async () => {
    setCreating(true);
    await axios.post("/api/profile/projects", { title: "New Project", subtitle: "Describe your project" });
    setCreating(false);
    onCreated();
  };

  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--panel,transparent)] p-4">
      <h3 className="mb-3 text-sm font-semibold text-foreground-h">Projects</h3>
      {!projects ? (
        <div className="h-40 animate-pulse rounded-xl bg-white/5" />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {projects.map((p) => (
            <ProjectCard key={p._id} p={p} />
          ))}
          <button
            onClick={create}
            disabled={creating}
            className="flex h-44 w-full items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/5 text-sm text-foreground-d/80 hover:bg-white/10"
          >
            + Create a New Project
          </button>
        </div>
      )}
    </section>
  );
}

function ProjectCard({ p }: { p: ProfileProject }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))]">
      <div className="h-28 w-full bg-white/5">
        {p.coverUrl ? <img src={`profileProjects/${p.coverUrl}`} alt="" className="h-full w-full object-cover" /> : null}
      </div>
      <div className="p-3">
        <div className="text-sm font-semibold text-foreground-h">{p.title}</div>
        <div className="line-clamp-2 text-xs text-foreground-d/80">{p.subtitle}</div>
        {p.members?.length ? (
          <div className="mt-3 flex -space-x-2">
            {p.members.slice(0, 5).map((m, i) => (
              <img key={i} src={`/avatars/${m}`} className="h-7 w-7 rounded-full border border-black/20" />
            ))}
          </div>
        ) : null}
        <div className="mt-3">
          <button className="rounded-full border border-white/15 px-3 py-1 text-xs text-foreground-h hover:bg-white/10">VIEW ALL</button>
        </div>
      </div>
    </div>
  );
}
