import DashboardCards from "../shared/DashboardCards"
import FinancialCard from "../shared/FinancialCard"
import Footer from "../shared/Footer"
import Graph2 from "../shared/Graph2"
import OrderOverview from "../shared/OrderOverview"

const Dashboard = () => {
  return (
    <div>
      <FinancialCard/>
      <DashboardCards/>
      <Graph2/>
      <OrderOverview/>
      <Footer/>
    </div>
  )
}

export default Dashboard
