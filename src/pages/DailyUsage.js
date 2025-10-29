import { DataGrid } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import axios from "axios";

export default function DailyUsage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  // ستون‌ها متناسب با داده روزانه
  const columns = [
    { field: "user", headerName: "کاربر", width: 150 },
    { field: "total_bytes_used", headerName: "مجموع مصرف روزانه", width: 180 },
    { field: "date", headerName: "تاریخ", width: 150 },
  ];

  useEffect(() => {
  axios
    .get("http://127.0.0.1:8000/api/daily-calculate/")
    .then((res) => {
      const formattedData = res.data.map((item) => ({
        ...item,
        total_bytes_used: (item.total_bytes_used / (1024 * 1024)).toFixed(2) + " MB",
      }));
      setRows(formattedData);
      setLoading(false);
    })
    .catch((err) => {
      console.error(err);
      setLoading(false);
    });
}, []);

  if (loading) return <p>در حال بارگذاری داده‌ها...</p>;

  return (
    <div style={{ height: 500, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={10}
        rowsPerPageOptions={[10]}
        getRowId={(row) => `${row.user}_${row.date}`} // یکتا بودن
      />
    </div>
  );
}