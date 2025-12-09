import { DataGrid } from "@mui/x-data-grid";
import { Tooltip, IconButton } from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";
import TableViewIcon from "@mui/icons-material/TableView";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { useEffect, useState } from "react";
import axios from "axios";

export default function DailyUsage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const columns = [
    { field: "user", headerName: "کاربر", width: 150 },
    { field: "total_bytes_used", headerName: "مجموع مصرف روزانه", width: 180 },
    { field: "date", headerName: "تاریخ", width: 150 },
  ];

  // ------------------------------
  // 1) گرفتن داده اولیه
  // ------------------------------
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8001/api/daily-calculate/")
      .then((res) => {
        const formattedData = res.data.map((item) => ({
          user: item.username,
          total_bytes_used:
            (item.total_bytes_used / (1024 * 1024)).toFixed(2) + " MB",
          date: item.date,
        }));
        setRows(formattedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // ------------------------------
  // 2) WebSocket — ریل‌تایم آپدیت شدن
  // ------------------------------
  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8001/ws/daily_usage/");

    ws.onopen = () => console.log("WS DailyUsage connected");

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      console.log("📩 DailyUsage WS update:", msg);

      if (msg.model === "daily") {
        setRows((prev) => {
          const username = msg.user;

          const existingIndex = prev.findIndex((r) => r.user === username);

          // حذف
          if (msg.action === "delete") {
            return prev.filter((r) => r.user !== username);
          }

          // اضافه / آپدیت
          const newRow = {
            user: username,
            total_bytes_used:
              (msg.total_bytes_used / (1024 * 1024)).toFixed(2) + " MB",
            date: msg.date,
          };

          if (existingIndex !== -1) {
            // آپدیت
            const updated = [...prev];
            updated[existingIndex] = newRow;
            return updated;
          } else {
            // اضافه
            return [...prev, newRow];
          }
        });
      }
    };

    ws.onclose = () => console.log("WS DailyUsage closed");
    ws.onerror = (err) => console.log("⚠ WS Error DailyUsage:", err);

    return () => ws.close();
  }, []);

  // ------------------------------
  // UI
  // ------------------------------
  if (loading) return <p>در حال بارگذاری داده‌ها...</p>;

  return (
    <div style={{ height: 550, width: "100%", direction: "rtl" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={10}
        getRowId={(row) => `${row.user}_${row.date}`}
      />

      <div
        style={{
          marginTop: 20,
          display: "flex",
          gap: 10,
          justifyContent: "flex-end",
          direction: "rtl",
        }}
      >
        <Tooltip title="دانلود فایل CSV" arrow>
          <IconButton
            onClick={() =>
              window.open("http://127.0.0.1:8001/api/export/daily/csv/", "_blank")
            }
            sx={{
              backgroundColor: "#1976d2",
              color: "white",
              "&:hover": { backgroundColor: "#115293" },
              boxShadow: 2,
            }}
          >
            <DescriptionIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title="دانلود فایل Excel" arrow>
          <IconButton
            onClick={() =>
              window.open("http://127.0.0.1:8001/api/export/daily/excel/", "_blank")
            }
            sx={{
              backgroundColor: "#2e7d32",
              color: "white",
              "&:hover": { backgroundColor: "#1b5e20" },
              boxShadow: 2,
            }}
          >
            <TableViewIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title="دانلود فایل PDF" arrow>
          <IconButton
            onClick={() =>
              window.open("http://127.0.0.1:8001/api/export/daily/pdf/", "_blank")
            }
            sx={{
              backgroundColor: "#d32f2f",
              color: "white",
              "&:hover": { backgroundColor: "#9a0007" },
              boxShadow: 2,
            }}
          >
            <PictureAsPdfIcon />
          </IconButton>
        </Tooltip>
      </div>
    </div>
  );
}