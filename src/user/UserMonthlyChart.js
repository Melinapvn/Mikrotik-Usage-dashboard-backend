import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axios";

export default function UserMonthlyUsage() {
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMonthlyUsage = async () => {
      try {
        const response = await axiosInstance.get("me/monthly/");
        setMonthlyData(response.data);
      } catch (err) {
        console.error(err);
        setError("خطا در دریافت اطلاعات مصرف ماهانه");
      } finally {
        setLoading(false);
      }
    };

    fetchMonthlyUsage();
  }, []);

  if (loading) return <p>در حال بارگذاری...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>مصرف ماهانه شما</h2>
      <ul>
        {monthlyData.map((item) => (
          <li key={item.id}>
            ماه: {item.month} — مصرف: {item.total_bytes_used} بایت
          </li>
        ))}
      </ul>
    </div>
  );
}