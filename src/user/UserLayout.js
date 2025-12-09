import { Outlet } from "react-router-dom";
import UserSidebar from "./UserSidebar";

export default function UserLayout() {
  return (
    <div style={{ display: "flex", direction: "rtl" }}>
      <UserSidebar />

      <div style={{ flex: 1, padding: "20px", marginRight: "250px" }}>
        <Outlet />
      </div>
    </div>
  );
}