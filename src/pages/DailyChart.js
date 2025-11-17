import { useEffect, useState } from "react";
import axios from "axios";
import { Paper, Typography, Card, CardContent } from "@mui/material";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer 
} from "recharts";

export default function DailyChart() {
  // --- state برای داده‌ها ---
  const [data, setData] = useState([]);        // مصرف روزانه
  const [topUsers, setTopUsers] = useState([]); // بیشترین مصرف‌کنندگان
  const [loading, setLoading] = useState(true);

  // --- بار اول API: مصرف روزانه ---
  useEffect(() => {
    axios.get("http://127.0.0.1:8001/api/daily-calculate/")
      .then(res => {
        const todayData = res.data.map(d => ({
          id: d.id,
          user: d.username,
          total: d.total_bytes_used / (1024 * 1024) // تبدیل به MB
        }));
        setData(todayData);
        setLoading(false);
      })
      .catch(err => {
        console.error("خطا در دریافت مصرف روزانه:", err);
        setLoading(false);
      });
  }, []);

  // --- بار اول API: کاربران برتر ---
  useEffect(() => {
    axios.get("http://127.0.0.1:8001/api/top-consumers-daily/")
      .then(res => setTopUsers(res.data))
      .catch(err => console.error("خطا در دریافت کاربران برتر:", err));
  }, []);

  // --- WebSocket برای داده‌های زنده ---
  useEffect(() => {
    const socket = new WebSocket("ws://127.0.0.1:8001/ws/daily_usage/");

    socket.onopen = () => console.log("✅ WebSocket daily connected");

    socket.onmessage = (e) => {
      const msg = JSON.parse(e.data);
      console.log("📩 WS Daily update:", msg);

      // --- مصرف روزانه ---
      if(msg.model === "daily") {
        setData(prev => {
          const index = prev.findIndex(d => d.id === msg.id);
          if(index !== -1) {
            const newData = [...prev];
            newData[index] = { id: msg.id, user: msg.user, total: msg.total_bytes_used / (1024*1024) };
            return newData;
          } else {
            return [...prev, { id: msg.id, user: msg.user, total: msg.total_bytes_used / (1024*1024) }];
          }
        });
      }

      // --- کاربران برتر ---
      if(msg.model === "top_daily") {
        setTopUsers(msg.topUsers.map(u => ({
          id: u.id,
          user: u.user,
          total_bytes_used: u.total_bytes_used
        })));
      }
    };

    socket.onclose = () => console.log("❌ WS Daily closed");
    socket.onerror = (err) => console.error("⚠️ WebSocket error:", err);

    // --- پاکسازی هنگام خروج از component ---
    return () => socket.close();
  }, []);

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
            <YAxis tickFormatter={(v) => v.toFixed(1) + " MB"} />
            <Tooltip />
            <Bar dataKey="total" fill="#38bdf8" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>

      {/* --- نمودار ۵ مصرف‌کننده برتر --- */}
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
                  dataKey="user"
                  type="category"
                  width={160}
                  style={{ fontSize: 13, direction: "ltr" }}
                />
                <Tooltip 
                  formatter={(v) => [(v / (1024 * 1024)).toFixed(2) + " MB", "مصرف"]}
                />
                <Bar dataKey="total_bytes_used" fill="#1976d2" radius={[8, 8, 8, 8]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}