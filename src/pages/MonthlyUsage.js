import { DataGrid } from "@mui/x-data-grid";
import { Tooltip, IconButton } from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";
import TableViewIcon from "@mui/icons-material/TableView";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { useEffect, useState } from "react";
import axios from "axios";

export default function MonthlyUsage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const columns = [
    { field: "user", headerName: "کاربر", width: 150 },
    { field: "total_bytes_used", headerName: "مجموع مصرف ماهیانه", width: 200 },
    { field: "month", headerName: "ماه", width: 120 },
    { field: "year", headerName: "سال", width: 120 },
  ];

  // ---------------------------------------------------
  // 1) دریافت اولیه داده ها از API
  // ---------------------------------------------------
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8001/api/Monthly-calculate/")
      .then((res) => {
        const formattedData = res.data.map((item) => ({
          user: item.username,
          year: item.year,
          month: item.month,
          total_bytes_used:
            (item.total_bytes_used / (1024 * 1024 * 1024)).toFixed(2) + " GB",
        }));
        setRows(formattedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("خطا در گرفتن داده اولیه:", err);
        setLoading(false);
      });
  }, []);

  // ---------------------------------------------------
  // 2) WebSocket برای آپدیت خودکار جدول ماهیانه
  // ---------------------------------------------------
  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8001/ws/monthly_usage/");

    ws.onopen = () => console.log("WS MonthlyUsage connected");

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);

      if (msg.model === "monthly_usage") {
        console.log("📩 آپدیت جدید ماهانه:", msg);

        const formatted = msg.records.map((d) => ({
          user: d.user__username,
          year: d.year,
          month: d.month,
          total_bytes_used:
            (d.total_bytes_used / (1024 * 1024 * 1024)).toFixed(2) + " GB",
        }));

        setRows(formatted);
      }
    };

    ws.onerror = (err) => console.error("WS error:", err);
    ws.onclose = () => console.log("WS closed");

    return () => ws.close();
  }, []);

  // ---------------------------------------------------

  const handleExportCSV = () => {
    window.open("http://127.0.0.1:8001/api/export/monthly/csv/", "_blank");
  };

  const handleExportExcel = () => {
    window.open("http://127.0.0.1:8001/api/export/monthly/excel/", "_blank");
  };

  const handleExportPDF = () => {
    window.open("http://127.0.0.1:8001/api/export/monthly/pdf/", "_blank");
  };

  if (loading) return <p>در حال بارگذاری داده‌ها...</p>;

  return (
    <div style={{ height: 550, width: "100%", direction: "rtl" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={10}
        rowsPerPageOptions={[10]}
        getRowId={(row) => `${row.user}_${row.month}_${row.year}`}
      />

      {/* دکمه‌های خروجی */}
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
            onClick={handleExportCSV}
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
            onClick={handleExportExcel}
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
            onClick={handleExportPDF}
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