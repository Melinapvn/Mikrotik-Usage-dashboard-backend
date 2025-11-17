import { useEffect, useState } from "react";
import axios from "axios";
import { Paper, Typography, Card, CardContent } from "@mui/material";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer 
} from "recharts";

export default function MonthlyChart() {
  const [data, setData] = useState([]);
  const [topUsersMonth, setTopUsersMonth] = useState([]);
  const [loading, setLoading] = useState(true);

  // 📅 دریافت مصرف کل ماه جاری
  useEffect(() => {
    axios.get("http://127.0.0.1:8001/api/Monthly-calculate/")
      .then(res => {
        const monthData = res.data.map(d => ({         
          user: d.username,
          total: d.total_bytes_used / (1024 * 1024 * 1024) // GB
        }));
        setData(monthData);
        setLoading(false);
      })
      .catch(err => {
        console.error("خطا در دریافت مصرف ماهانه:", err);
        setLoading(false);
      });
  }, []);

  // 🔥 دریافت ۵ مصرف‌کننده برتر ماه
  useEffect(() => {
    axios.get("http://127.0.0.1:8001/api/top_consumers_monthly/")
      .then(res => setTopUsersMonth(res.data))
      .catch(err => console.error("خطا در دریافت کاربران برتر ماه:", err));
  }, []);

  if (loading) return <p>در حال بارگذاری داده‌ها...</p>;

  return (
    <div>
      {/* --- نمودار اصلی مصرف ماه --- */}
      <Paper sx={{ p: 2, mb: 4 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          📈 چارت مصرف کاربران در ماه جاری (GB)
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="user" />
            <YAxis 
              tickFormatter={(v) => v.toFixed(1) + " GB"}
              tick={{ dx: -50, textAnchor: "end" }}
              width={70}
            />
            <Tooltip />
            <Bar dataKey="total" fill="#7b1fa2" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>

      {/* --- چارت ۵ مصرف‌کننده برتر ماه --- */}
      <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
            🌙 بیشترین مصرف‌کنندگان این ماه
          </Typography>

          {topUsersMonth.length === 0 ? (
            <Typography color="text.secondary">داده‌ای یافت نشد</Typography>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart 
                data={topUsersMonth} 
                layout="vertical" 
                margin={{ top:10, left: 100, right: 20,bottom:10 }}
              >
                <XAxis 
                  type="number" 
                  tickFormatter={(v) => (v / (1024 * 1024 * 1024)).toFixed(1) + " GB"} 
                />
                <YAxis 
                  dataKey="user__username"
                  type="category" 
                  width={160}
                  style={{fontSize:13,direction:"ltr"}}
                />
                <Tooltip 
                  formatter={(v) => [(v / (1024 * 1024 * 1024)).toFixed(2) + " GB", "مصرف"]}
                />
                <Bar dataKey="total_bytes_used" fill="#ab47bc" radius={[8, 8, 8, 8]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}