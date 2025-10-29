// src/components/LiveUsage.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { Box, Paper, Typography } from "@mui/material";

export default function LiveUsage({ apiUrl = "http://127.0.0.1:8000/api/daily-usage/", refreshInterval = 10000 }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchNow = () => {
      axios.get(apiUrl)
        .then((res) => {
          if (!mounted) return;
          const data = Array.isArray(res.data) ? res.data : (res.data.results || []);
          setRows(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("LiveUsage fetch error", err);
          setLoading(false);
        });
    };

    fetchNow();
    const id = setInterval(fetchNow, refreshInterval);

    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [apiUrl, refreshInterval]);

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Typography variant="h6">مصرف لحظه‌ای (آخرین نمونه‌ها)</Typography>
      {loading ? (
        <Typography>در حال بارگذاری...</Typography>
      ) : rows.length === 0 ? (
        <Typography>داده‌ای برای نمایش وجود ندارد.</Typography>
      ) : (
        <Box component="div" sx={{ mt: 1 }}>
          {rows.slice(0, 6).map((r, i) => (
            <Box key={i} sx={{ display: "flex", justifyContent: "space-between", py: 0.5, borderBottom: "1px dashed #eee" }}>
              <div>{r.user ?? r.mac_address ?? "unknown"}</div>
              <div>{(r.total_bytes ?? (r.bytes_in && r.bytes_out ? r.bytes_in + r.bytes_out : 0)).toLocaleString()} bytes</div>
              <div>{r.snapshot_time ? new Date(r.snapshot_time).toLocaleTimeString() : ""}</div>
            </Box>
          ))}
        </Box>
      )}
    </Paper>
  );
}