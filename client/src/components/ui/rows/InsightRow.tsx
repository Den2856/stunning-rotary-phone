import AuthorsTable from "../Insight/AuthorsTable";
import ProjectsStatusTable from "../Insight/ProjectsStatusTable";

export default function InsightRow() {
  return (
    <div className="mt-4 px-3 grid grid-cols-1 gap-4 xl:grid-cols-2">
      <AuthorsTable />
      <ProjectsStatusTable />
    </div>
  );
}
