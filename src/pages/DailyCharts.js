import { useEffect, useState } from "react";
import axios from "axios";
import { Paper, Typography } from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

export default function DailyChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/daily-calculate/")
      .then(res => {
        // داده را آماده می‌کنیم: فقط رکوردهای امروز
		console.log("dadeye daryafti",res.data);
        const todayStr = new Date().toISOString().slice(0,10);
        const todayData = res.data.filter(d => String(d.date).startsWith(todayStr))
          .map(d => ({
            user: d.username,
            total: d.total_bytes_used / (1024 * 1024) // MB
          }));
        setData(todayData);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if(loading) return <p>در حال بارگذاری داده‌ها...</p>;

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6" sx={{ mb:2 }}>چارت مصرف امروز کاربران (MB)</Typography>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
		  <XAxis dataKey="user" angle={-20} textAnchor="end" height={70} />
          <YAxis tickFormatter={(v) => v.toFixed(1) + " MB"} />
          <Tooltip formatter={(v) => v.toFixed(2) + " MB"} />
          <Bar dataKey="total" fill="#38bdf8" />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
}