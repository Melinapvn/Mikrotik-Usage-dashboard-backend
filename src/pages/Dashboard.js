// src/pages/Dashboard.jsx
import Sidebar from "../layout/Sidebar";
import StatsCards from "../components/StatsCards";
import UserTable from "../components/UserTable";
import LiveUsage from "../components/LiveUsage";
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Box, Paper, Typography } from "@mui/material";


export default function Dashboard() {
  const [liveUsage, setLiveUsage] = useState([]);
  const [dailyCalc, setDailyCalc] = useState([]); // from daily-calculate API
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCard, setSelectedCard] = useState("today"); // which featured to show

  useEffect(() => {
    let mounted = true;
    const fetchAll = async () => {
      try {
        const [liveRes, dailyRes] = await Promise.all([
          axios.get("http://127.0.0.1:8001/api/daily-usage/").catch(e => ({ data: [] })),
          axios.get("http://127.0.0.1:8001/api/daily-calculate/").catch(e => ({ data: [] })),
        ]);
        if (!mounted) return;
        setLiveUsage(Array.isArray(liveRes.data) ? liveRes.data : (liveRes.data.results || []));
        setDailyCalc(Array.isArray(dailyRes.data) ? dailyRes.data : (dailyRes.data.usage || dailyRes.data.results || []));
        setLoading(false);
      } catch (err) {
        if (!mounted) return;
        console.error(err);
        setError(err);
        setLoading(false);
      }
    };

    fetchAll();
    return () => {
      mounted = false;
    };
  }, []);

  // محاسبهٔ آمار
  const computeStats = () => {
    // today total: جمع total_bytes_used در dailyCalc برای تاریخ امروز (یا اگر dailyCalc فقط یک تاریخ برگشته، از آن استفاده کن)
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayRows = dailyCalc.filter(d => String(d.date).startsWith(todayStr));
    const todayTotal = todayRows.reduce((s, r) => s + (r.total_bytes_used || 0), 0);

    // month total: جمع ردیف‌های monthly در dailyCalc برای ماه جاری
    const now = new Date();
    const thisMonth = now.getMonth() + 1;
    const thisYear = now.getFullYear();
    const monthRows = dailyCalc.filter(d => {
      const dt = new Date(d.date);
      return dt.getMonth() + 1 === thisMonth && dt.getFullYear() === thisYear;
    });
    const monthTotal = monthRows.reduce((s, r) => s + (r.total_bytes_used || 0), 0);

    // year total: مشابه ماه
    const yearRows = dailyCalc.filter(d => {
      const dt = new Date(d.date);
      return dt.getFullYear() === thisYear;
    });
    const yearTotal = yearRows.reduce((s, r) => s + (r.total_bytes_used || 0), 0);

    // active users: تعداد unique users در LiveUsage
    const activeUsers = new Set(liveUsage.map(r => (typeof r.user === "object" && r.user.username) ? r.user.username : (r.user || r.mac_address))).size;

    const stats = {
      todayTotal,
      monthTotal,
      yearTotal,
      activeUsers,
      // human readable
      todayTotalDisplay: (todayTotal / (1024 * 1024)).toFixed(2) + " MB",
      monthTotalDisplay: (monthTotal / (1024 * 1024)).toFixed(2) + " MB",
      yearTotalDisplay: (yearTotal / (1024 * 1024 * 1024)).toFixed(2) + " GB",
    };
    return stats;
  };

  const stats = computeStats();

  // Featured block content depending on selectedCard
  // Featured block content depending on selectedCard
  const Featured = () => {
    const todayStr = new Date().toISOString().slice(0, 10);

    if (selectedCard === "today") {
      const todayCount = dailyCalc.filter(d => String(d.date).startsWith(todayStr)).length;
      return (
        <Paper sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6">جزئیات: مصرف امروز</Typography>
          <Typography>جمع کل امروز: {stats.todayTotalDisplay}</Typography>
          <Typography>تعداد رکوردهای امروز: {todayCount}</Typography>
        </Paper>
      );
    }

    if (selectedCard === "month") {
      // محاسبه محلی monthRows داخل Featured (بجای استفاده از متغیر تعریف‌شده در computeStats)
      const now = new Date();
      const thisMonth = now.getMonth() + 1;
      const thisYear = now.getFullYear();
      const monthRows = dailyCalc.filter(d => {
        const dt = new Date(d.date);
        return dt.getMonth() + 1 === thisMonth && dt.getFullYear() === thisYear;
      });
      return (
        <Paper sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6">جزئیات: مصرف این ماه</Typography>
          <Typography>جمع کل این ماه: {stats.monthTotalDisplay}</Typography>
          <Typography>روزهای موجود در داده: {new Set(monthRows.map(r => r.date)).size}</Typography>
        </Paper>
      );
    }

    if (selectedCard === "year") {
      return (
        <Paper sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6">جزئیات: مصرف سال</Typography>
          <Typography>جمع کل سال: {stats.yearTotalDisplay}</Typography>
        </Paper>
      );
    }

    return (
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="h6">کاربران فعال</Typography>
        <Typography>تعداد کاربران فعال: {stats.activeUsers}</Typography>
      </Paper>
    );
  };

  return (
    <div style={{ display: "flex", direction: "rtl" }}>
      <Sidebar />
      <div style={{ padding: 20, width: "100%" }}>
        {loading && <p>در حال بارگذاری داده‌ها...</p>}
        {error && <p>خطا در دریافت داده: {error.message}</p>}

        {!loading && !error && (
          <>
            <StatsCards stats={stats} onSelect={setSelectedCard} />
            <Featured />
            <LiveUsage />
            <UserTable rows={liveUsage} />
			
          </>
        )}

        <Outlet />
      </div>
    </div>
  );
}