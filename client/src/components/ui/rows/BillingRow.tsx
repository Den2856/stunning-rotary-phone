import BillingInfoRow from "../billing/BillingInfoRow";
import WalletRow from "../wallet/WalletRow";


export default function BillingRow() {
  return (
    <div className="mt-4 px-3 grid gap-4 xl:grid-cols-1">
      <WalletRow />
      <BillingInfoRow />
    </div>
  );
}