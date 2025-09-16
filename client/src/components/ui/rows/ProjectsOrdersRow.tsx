import ProjectsTable from "../dashboard/Projects";
import OrdersOverview from "../dashboard/Orders";

export default function ProjectsOrdersRow() {
  return (
    <div className="my-4 px-3 grid grid-cols-1 gap-4 xl:grid-cols-4 items-stretch">
      <div className="xl:col-span-3 h-full">
        <ProjectsTable />
      </div>
      <div className="xl:col-span-1 h-full">
        <OrdersOverview />
      </div>
    </div>
  );
}
