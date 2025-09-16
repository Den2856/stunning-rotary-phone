import ActivityCard from "../dashboard/ActivityCard";
import SalesOverviewCard from "../dashboard/SalesOverviewCard";

export default function AnalyticsRow() {
  return (
    <div className="mt-4 px-3 grid grid-cols-1 gap-4 xl:grid-cols-2">
      <ActivityCard />
      <SalesOverviewCard />
    </div>
  );
}
