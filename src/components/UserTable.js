import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";

export default function UserTable({ rows }) {
  const [filterValue, setFilterValue] = useState("");

  // تعریف ستون‌ها
  const columns = [
    { field: "user", headerName: "کاربر", width: 150 },
    { field: "mac_address", headerName: "MAC", width: 150 },
    { field: "bytes_in", headerName: "دانلود", width: 120 },
    { field: "bytes_out", headerName: "آپلود", width: 120 },
    { field: "total_bytes", headerName: "جمع کل", width: 120 },
    { field: "uptime", headerName: "مدت زمان", width: 150 },
    { field: "snapshot_time", headerName: "Snapshot", width: 180 },
  ];

  // فیلتر کردن ردیف‌ها بر اساس MAC
  const filteredRows = rows.filter((row) =>
    row.mac_address?.toLowerCase().includes(filterValue.toLowerCase())
  );

  return (
    <div style={{ width: "100%" }}>
      <input
        type="text"
        placeholder="فیلتر بر اساس MAC"
        value={filterValue}
        onChange={(e) => setFilterValue(e.target.value)}
        style={{
          marginBottom: 10,
          padding: 5,
          width: 200,
          borderRadius: 4,
          border: "1px solid #ccc",
        }}
      />
      <div style={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={filteredRows}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10]}
          disableSelectionOnClick
          getRowId={(row) => `${row.mac_address}_${row.snapshot_time}`}
        />
      </div>
    </div>
  );
}