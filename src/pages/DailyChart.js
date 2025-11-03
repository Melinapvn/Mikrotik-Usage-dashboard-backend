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

  // دریافت مصرف روزانه
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/daily-calculate/")
      .then(res => {
        const todayData = res.data.map(d => ({         
          user: String(d.user),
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

  // دریافت ۵ مصرف‌کننده برتر امروز
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/top-consumers-daily/")
      .then(res => setTopUsers(res.data))
      .catch(err => console.error("خطا در دریافت کاربران برتر:", err));
  }, []);

  if (loading) return <p>در حال بارگذاری داده‌ها...</p>;

  return (
    <div>
      {/* --- نمودار اصلی مصرف امروز --- */}
      <Paper sx={{ p: 2, mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          📊 چارت مصرف امروز کاربران (MB)
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="user" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#38bdf8" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>

      {/* --- چارت ۵ مصرف‌کننده برتر --- */}
      <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
            🔥 بیشترین مصرف‌کنندگان امروز
          </Typography>

          {topUsers.length === 0 ? (
            <Typography color="text.secondary">داده‌ای یافت نشد</Typography>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topUsers} layout="vertical" margin={{ top:10, left: 100, right: 20,bottom:10 }}>
                <XAxis 
                  type="number" 
                  tickFormatter={(v) => (v / (1024 * 1024)).toFixed(1) + " MB"} 
                />
                <YAxis 
                  dataKey="user__username" // ← این باید با فیلد view یکی باشه
                  type="category" 
                  width={160} 
				  style={{fontSize:13,direction:"ltr"}}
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