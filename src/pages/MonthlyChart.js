import { useEffect, useState } from "react";
import axios from "axios";
import { Paper, Typography } from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

export default function MonthlyChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/Monthly-calculate/") // یا مسیر واقعی
      .then(res => {
        // فرض: res.data = [{ user: 1, year: 2025, month: 10, total_bytes_used: 12345 }, ...]
        const chartData = res.data.map(d => ({
          user: String(d.user),
          total: Number(d.total_bytes_used) / (1024 * 1024) // MB
        }));
        setData(chartData);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>در حال بارگذاری داده‌ها...</p>;

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6" sx={{ mb:2 }}>چارت مصرف ماهانه (MB)</Typography>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="user" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" fill="#60a5fa" />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
}