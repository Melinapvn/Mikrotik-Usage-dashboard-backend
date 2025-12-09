import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./layout/Sidebar";

// Admin pages
import Dashboard from "./pages/Dashboard";
import DailyUsage from "./pages/DailyUsage";
import MonthlyUsage from "./pages/MonthlyUsage";
import DailyChart from "./pages/DailyChart";
import MonthlyChart from "./pages/MonthlyChart";
import Test from "./pages/Test";
import UserManagement from "./components/UserManagement";

// User pages
import UserLayout from "./user/UserLayout";
import UserDashboard from "./user/UserDashboard";
import UserDailyUsage from "./user/UserDailyUsage";
import UserMonthlyChart from "./user/UserMonthlyChart";
import UserRemaining from "./user/UserRemaining";
import UserAlerts from "./user/UserAlerts";

import Login from "./user/Login";
import PrivateRoute from "./user/PrivateRoute";

function AppWrapper() {
  const location = useLocation();

  const isLoginPage = location.pathname === "/login";
  const isUserPage = location.pathname.startsWith("/user");

  return (
    <>
      {/* مسیر login → بدون سایدبار */}
      {isLoginPage ? null : <Sidebar />}

      <div style={{ flex: 1, padding: "20px", marginRight: isLoginPage ? 0 : "250px" }}>
        <Routes>

          {/* صفحه ورود */}
          <Route path="/login" element={<Login />} />

          {/* مسیرهای admin با سایدبار */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/daily" element={<DailyUsage />} />
          <Route path="/monthly" element={<MonthlyUsage />} />
          <Route path="/daily-chart" element={<DailyChart />} />
          <Route path="/monthly-chart" element={<MonthlyChart />} />
          <Route path="/test" element={<Test />} />
          <Route path="/users" element={<UserManagement />} />

          {/* مسیرهای user با PrivateRoute */}
          <Route
            path="/user/*"
            element={
              <PrivateRoute>
                <UserLayout />
              </PrivateRoute>
            }
          >
            <Route path="dashboard" element={<UserDashboard />} />
            <Route path="daily" element={<UserDailyUsage />} />
            <Route path="monthly" element={<UserMonthlyChart />} />
            <Route path="remaining" element={<UserRemaining />} />
            <Route path="alerts" element={<UserAlerts />} />
          </Route>

        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}