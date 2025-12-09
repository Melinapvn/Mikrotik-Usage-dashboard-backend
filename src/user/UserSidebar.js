import { NavLink } from "react-router-dom";

export default function UserSidebar() {
  return (
    <div
      style={{
        width: "220px",
        backgroundColor: "#0f172a",
        color: "white",
        height: "100vh",
        padding: "20px",
        position: "fixed",
        right: 0,
        top: 0,
        direction: "rtl",
      }}
    >
      <h3 style={{ marginBottom: "30px" }}>پنل کاربر</h3>

      <nav>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "15px" }}>
            <NavLink
              to="dashboard"
              style={({ isActive }) => ({
                color: isActive ? "#38bdf8" : "white",
                textDecoration: "none",
                fontWeight: isActive ? "bold" : "normal",
              })}
            >
              🏠 داشبورد
            </NavLink>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <NavLink
              to="daily"
              style={({ isActive }) => ({
                color: isActive ? "#38bdf8" : "white",
                textDecoration: "none",
                fontWeight: isActive ? "bold" : "normal",
              })}
            >
              📅 مصرف روزانه
            </NavLink>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <NavLink
              to="monthly"
              style={({ isActive }) => ({
                color: isActive ? "#38bdf8" : "white",
                textDecoration: "none",
                fontWeight: isActive ? "bold" : "normal",
              })}
            >
              📆 گزارش ماهانه
            </NavLink>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <NavLink
              to="remaining"
              style={({ isActive }) => ({
                color: isActive ? "#38bdf8" : "white",
                textDecoration: "none",
                fontWeight: isActive ? "bold" : "normal",
              })}
            >
              📌 حجم و زمان باقی‌مانده
            </NavLink>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <NavLink
              to="alerts"
              style={({ isActive }) => ({
                color: isActive ? "#38bdf8" : "white",
                textDecoration: "none",
                fontWeight: isActive ? "bold" : "normal",
              })}
            >
              🔔 هشدارها
            </NavLink>
          </li>
		  <li style={{ marginTop: "30px", borderTop: "1px solid #334155", paddingTop: "20px" }}>
  <button
    onClick={() => {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }}
    style={{
      background: "transparent",
      border: "none",
      color: "#f87171",
      cursor: "pointer",
      fontSize: "16px",
    }}
  >
    🚪 خروج از حساب
  </button>
</li>
        </ul>
      </nav>
    </div>
  );
}