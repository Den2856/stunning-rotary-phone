import axios from "axios";
import { useEffect, useState } from "react";
import BillingInfoCard, { type BillingInfo } from "./BillingInfoCard";

export default function BillingInfoList() {
  const [rows, setRows] = useState<BillingInfo[] | null>(null);

  const load = async () => {
    const { data } = await axios.get<BillingInfo[]>("/api/billing/infos");
    setRows(data);
  };
  useEffect(() => { load(); }, []);

  const onDelete = async (id: string) => {
    await axios.delete(`/api/billing/infos/${id}`);
    load();
  };

  const onEdit = (id: string) => {
    console.log("edit", id);
  };

  if (!rows) {
    return <div className="h-[220px] rounded-xl border border-outline-default/20 bg-white/5 animate-pulse" />;
  }

  return (
    <section className="rounded-2xl border border-outline-default/20 bg-[var(--panel,transparent)] p-4">
      <div className="mb-3 text-sm font-semibold text-foreground-h">Billing Information</div>
      <div className="space-y-3">
        {rows.map((r) => (
          <BillingInfoCard key={r._id} info={r} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    </section>
  );
}
