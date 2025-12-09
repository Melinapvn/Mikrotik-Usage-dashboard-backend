import { useEffect, useState } from "react";
import axios from "axios";
import { Paper, Typography, Card, CardContent } from "@mui/material";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer 
} from "recharts";

export default function DailyChart() {
  const [data, setData] = useState([]);
  const [topUsers, setTopUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ---------------------------------------------------
  // 1) دریافت مصرف روزانه
  // ---------------------------------------------------
  useEffect(() => {
    axios.get("http://127.0.0.1:8001/api/daily-calculate/")
      .then(res => {
		console.log("Api response",res.data);  
        const todayData = res.data.map(d => ({
          id: d.id,
          user: d.username,
          total: d.total_bytes_used / (1024 * 1024) // MB
        }));
        setData(todayData);
        setLoading(false);
      })
      .catch(err => {
        console.error("خطا در دریافت مصرف روزانه:", err);
        setLoading(false);
      });
  }, []);

  // ---------------------------------------------------
  // 2) دریافت ۵ مصرف‌کننده برتر روز
  // ---------------------------------------------------
  useEffect(() => {
    axios.get("http://127.0.0.1:8001/api/top-consumers-daily/")
      .then(res => setTopUsers(res.data))
      .catch(err => console.error("خطا در دریافت کاربران برتر روز:", err));
  }, []);

  // ---------------------------------------------------
  // 3) WebSocket داده‌های مصرف روزانه (realtime)
  // ---------------------------------------------------
  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8001/ws/daily_usage/");

    ws.onopen = () => console.log("WS Daily connected");

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      console.log("📩 WS Daily update:", msg);

      if (msg.model === "daily") {
        // حذف
        if (msg.action === "delete") {
          setData(prev => prev.filter(item => item.id !== msg.id));
          return;
        }
        // اضافه / آپدیت
        setData(prev => {
          const existingIndex = prev.findIndex(d => d.user === msg.user);
          if (existingIndex !== -1) {
            const newData = [...prev];
            newData[existingIndex] = { 
              ...newData[existingIndex], 
              total: msg.total_bytes_used / (1024 * 1024) 
            };
            return newData;
          } else {
            return [...prev, { 
              id: msg.id, 
              user: msg.user, 
              total: msg.total_bytes_used / (1024 * 1024) 
            }];
          }
        });
      }
    };

    ws.onclose = () => console.log("WS Daily closed");
    ws.onerror = (err) => console.error("⚠️ WS Daily error:", err);

    return () => ws.close();
  }, []);

  // ---------------------------------------------------
  // 4) WebSocket برای Top Daily (realtime)
  // ---------------------------------------------------
  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8001/ws/top_daily/");

    ws.onopen = () => console.log("WS Top Daily connected");

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      console.log("📩 WS Top Daily update:", msg);

      if (msg.model === "top_daily") {
        setTopUsers(msg.users);
      }
    };

    ws.onclose = () => console.log("WS Top Daily closed");
    ws.onerror = (err) => console.error("⚠️ WS Top Daily error:", err);

    return () => ws.close();
  }, []);

  // ---------------------------------------------------
  // UI
  // ---------------------------------------------------
  if (loading) return <p>در حال بارگذاری داده‌ها...</p>;

  return (
    <div>
      {/* --- نمودار مصرف روزانه --- */}
      <Paper sx={{ p: 2, mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          📊 چارت مصرف امروز کاربران (MB)
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="user" />
            <YAxis tickFormatter={(v) => v.toFixed(1) + " MB"} width={70} />
            <Tooltip />
            <Bar dataKey="total" fill="#38bdf8" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>

      {/* --- چارت ۵ مصرف‌کننده برتر روز --- */}
      <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
            🔥 بیشترین مصرف‌کنندگان امروز
          </Typography>

          {topUsers.length === 0 ? (
            <Typography color="text.secondary">داده‌ای یافت نشد</Typography>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart 
                data={topUsers} 
                layout="vertical"
                margin={{ top:10, left: 100, right: 20, bottom:10 }}
              >
                <XAxis 
                  type="number" 
                  tickFormatter={(v) => (v / (1024 * 1024)).toFixed(1) + " MB"} 
                />
                <YAxis
                  dataKey="user__username"
                  type="category"
                  width={160}
                  style={{ fontSize: 13, direction: "ltr" }}
                />
                <Tooltip 
                  formatter={(v) => [(v / (1024 * 1024)).toFixed(2) + " MB", "مصرف"]}
                />
                <Bar dataKey="total_bytes_used" fill="#1976d2" radius={[8,8,8,8]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}