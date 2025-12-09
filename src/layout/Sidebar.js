import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        backgroundColor: "#1e293b",
        color: "white",
        height: "100vh",
        padding: "20px",
        position: "fixed",
        right: 0,
        top: 0,
        direction: "rtl",
      }}
    >
      <h3 style={{ marginBottom: "30px" }}>پنل مدیریت</h3>

      <nav>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "15px" }}>
            <NavLink
              to="/"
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
              to="/daily"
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
              to="/daily-chart"
              style={({ isActive }) => ({
                color: isActive ? "#38bdf8" : "white",
                textDecoration: "none",
                fontWeight: isActive ? "bold" : "normal",
              })}
            >
              📊 چارت تحلیلی روزانه
            </NavLink>
          </li>

          <li style={{ marginBottom: "15px", marginTop: "30px" }}>
            <NavLink
              to="/monthly"
              style={({ isActive }) => ({
                color: isActive ? "#38bdf8" : "white",
                textDecoration: "none",
                fontWeight: isActive ? "bold" : "normal",
              })}
            >
              📆 مصرف ماهیانه
            </NavLink>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <NavLink
              to="/monthly-chart"
              style={({ isActive }) => ({
                color: isActive ? "#38bdf8" : "white",
                textDecoration: "none",
                fontWeight: isActive ? "bold" : "normal",
              })}
            >
              📊 چارت تحلیلی ماهانه
            </NavLink>
          </li>
		  <li style={{ marginBottom: "15px", marginTop: "20px" }}>
  <NavLink
    to="/users"
    style={({ isActive }) => ({
      color: isActive ? "#38bdf8" : "white",
      textDecoration: "none",
      fontWeight: isActive ? "bold" : "normal",
    })}
  >
    👤 مدیریت کاربران
  </NavLink>
</li>
        </ul>
      </nav>
    </div>
  );
}