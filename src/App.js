import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./layout/Sidebar";
import Dashboard from "./pages/Dashboard";
import DailyUsage from "./pages/DailyUsage";
import MonthlyUsage from "./pages/MonthlyUsage";
import DailyChart from "./pages/DailyChart";
import MonthlyChart from "./pages/MonthlyChart";
import Test from "./pages/Test";

function App() {
  return (
    <BrowserRouter>

      <div style={{ display: "flex", direction: "rtl" }}>

        <Sidebar />

        <div style={{ flex: 1, padding: "20px", marginRight:"250px" }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/daily" element={<DailyUsage />} />
            <Route path="/monthly" element={<MonthlyUsage />} />
			<Route path="/daily-chart" element={<DailyChart />} />
			<Route path="/monthly-chart" element={<MonthlyChart />} />
			<Route path="/test" element={<Test />} />
          </Routes>
        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;