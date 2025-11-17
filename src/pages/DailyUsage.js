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

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8001/api/daily-calculate/")
      .then((res) => {
        const formattedData = res.data.map((item) => ({
          user:item.username,
          total_bytes_used:
            (item.total_bytes_used / (1024 * 1024)).toFixed(2) + " MB",
		  date:item.date,	
        }));
        setRows(formattedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleExportCSV = () => {
    window.open("http://127.0.0.1:8001/api/export/daily/csv/", "_blank");
  };

  const handleExportExcel = () => {
    window.open("http://127.0.0.1:8001/api/export/daily/excel/", "_blank");
  };

  const handleExportPDF = () => {
    window.open("http://127.0.0.1:8001/api/export/daily/pdf/", "_blank");
  };

  if (loading) return <p>در حال بارگذاری داده‌ها...</p>;

  return (
    <div style={{ height: 550, width: "100%", direction: "rtl" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={10}
        rowsPerPageOptions={[10]}
        getRowId={(row) => `${row.user}_${row.date}`}
      />

      {/* دکمه‌ها زیر جدول */}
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