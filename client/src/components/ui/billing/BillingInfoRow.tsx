import BillingInfoList from "../billing/BillingInfoList";
import TransactionsCard from "../billing/TransactionsCard";

export default function BillingInfoRow() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <BillingInfoList />
        </div>
        <div className="xl:col-span-4">
          <TransactionsCard />
        </div>
      </div>
    </div>
  );
}
