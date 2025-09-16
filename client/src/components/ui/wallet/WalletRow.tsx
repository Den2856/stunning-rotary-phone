import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import CardShowcase, { type UICard } from "../wallet/CardShowcase";
import PaymentMethodsCompact from "./PaymentMethodsCompact";
import AddCardModal from "./AddCardModal";
import InvoicesCard from "../wallet/InvoicesCard";
import IncomeTile from "../wallet/IncomeTile";

type Income = { key: "salary" | "paypal"; title: string; subtitle?: string; amount: number };

export default function WalletRow() {
  const [cards, setCards] = useState<UICard[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [income, setIncome] = useState<Income[]>([]);
  const [adding, setAdding] = useState(false);

  const load = async () => {
    const [{ data: cardsRes }, { data: incomeRes }] = await Promise.all([
      axios.get<UICard[]>("/api/wallet/cards"),
      axios.get<Income[]>("/api/wallet/income"),
    ]);
    setCards(cardsRes);
    setIncome(incomeRes);
    setActiveId((id) => id ?? cardsRes[0]?._id ?? null);
  };

  useEffect(() => { load(); }, []);

  const active = useMemo(
    () => cards.find((c) => c._id === activeId) ?? cards[0] ?? null,
    [cards, activeId]
  );

  const salary = income.find((i) => i.key === "salary");
  const paypal = income.find((i) => i.key === "paypal");

  return (
    <div className="w-full space-y-6">
      <div className="grid grid-cols-1 gap-4 items-stretch xl:grid-cols-12">
        <div className="xl:col-span-5 h-full [&>*]:h-full">
          <CardShowcase card={active} onAdd={() => setAdding(true)} />
        </div>

        <div className="xl:col-span-2 flex max-md:gap-4 flex-col justify-around">
          <IncomeTile
            title={salary?.title ?? "Salary"}
            subtitle={salary?.subtitle}
            amount={salary?.amount ?? 0}
          />
          <IncomeTile
            title={paypal?.title ?? "Paypal"}
            subtitle={paypal?.subtitle}
            amount={paypal?.amount ?? 0}
          />
        </div>

        <div className="xl:col-span-5 h-full [&>*]:h-full">
          <InvoicesCard />
        </div>
      </div>
      
      <PaymentMethodsCompact
        cards={cards}
        activeId={activeId}
        onSelect={setActiveId}
        onAdd={() => setAdding(true)}
        onChanged={load}
      />

      <AddCardModal
        open={adding}
        onClose={() => setAdding(false)}
        onAdded={() => {
          setAdding(false);
          load();
        }}
      />
    </div>
  );
}

