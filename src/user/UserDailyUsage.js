import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axios";

export default function UserDailyUsage() {
  const [dailyData, setDailyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDailyUsage = async () => {
      try {
        const response = await axiosInstance.get("me/daily/");
        setDailyData(response.data); // داده‌ها اینجا قرار می‌گیرن
      } catch (err) {
        console.error(err);
        setError("خطا در دریافت اطلاعات مصرف روزانه");
      } finally {
        setLoading(false);
      }
    };

    fetchDailyUsage();
  }, []);

  if (loading) return <p>در حال بارگذاری...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>مصرف روزانه شما</h2>
      <ul>
        {dailyData.map((item) => (
          <li key={item.id}>
            تاریخ: {item.date} - مصرف: {item.total_bytes_used} بایت
          </li>
        ))}
      </ul>
    </div>
  );
}