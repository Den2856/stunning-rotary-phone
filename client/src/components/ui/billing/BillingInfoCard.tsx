import { Pencil, Trash2 } from "lucide-react";

export type BillingInfo = {
  _id: string;
  fullName: string;
  company: string;
  email: string;
  vat: string;
};

export default function BillingInfoCard({
  info,
  onEdit,
  onDelete,
}: {
  info: BillingInfo;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="rounded-xl border border-outline-default/20 bg-[var(--card,rgba(255,255,255,0.06))] px-4 py-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-foreground-h">{info.fullName}</div>
          <div className="mt-1 text-[11px] leading-5 text-foreground-d/80">
            <div>
              <span className="opacity-70">Company Name:</span>&nbsp;{info.company}
            </div>
            <div>
              <span className="opacity-70">Email Address:</span>&nbsp;{info.email}
            </div>
            <div>
              <span className="opacity-70">VAT Number:</span>&nbsp;{info.vat}
            </div>
          </div>
        </div>

        <div className="shrink-0 space-x-2">
          <button
            onClick={() => onDelete(info._id)}
            className="inline-flex items-center gap-1 rounded-md border border-red-500/30 px-2 py-1 text-[11px] text-red-400 hover:bg-red-500/10"
          >
            <Trash2 className="h-3.5 w-3.5" /> DELETE
          </button>
          <button
            onClick={() => onEdit(info._id)}
            className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2 py-1 text-[11px] text-foreground-h hover:bg-white/10"
          >
            <Pencil className="h-3.5 w-3.5" /> EDIT
          </button>
        </div>
      </div>
    </div>
  );
}
