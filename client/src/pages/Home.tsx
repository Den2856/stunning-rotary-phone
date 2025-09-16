import Header from "../components/Header"
import AnalyticsRow from "../components/ui/rows/AnalyticsRow"
import TopSummary from "../components/ui/dashboard/TopSummary"
import ProjectsOrdersRow from "../components/ui/rows/ProjectsOrdersRow"
import PromosRow from "../components/ui/dashboard/PromosRow"

export default function Home() {


  return (
    <>
      <Header />
      <TopSummary />
      <PromosRow />
      <AnalyticsRow />
      <ProjectsOrdersRow />
    </>

  )
}
