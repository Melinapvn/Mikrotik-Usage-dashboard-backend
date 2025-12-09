import "./UserManagement.css";
import { useState, useEffect } from "react";
import axios from "axios";

export default function UserManagement() {
  const [users, setUsers] = useState([]);

  // فرم اضافه/ویرایش کاربر
  const [form, setForm] = useState({
    username: "",
    email: "",
    address: "",
  });

  const [editingId, setEditingId] = useState(null);

  // لود کاربران
  const loadUsers = async () => {
    const res = await axios.get("http://127.0.0.1:8001/api/mikrotik-users/");
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // ذخیره یا ویرایش
  const saveUser = async () => {
    if (editingId) {
      await axios.put(
        `http://127.0.0.1:8001/api/mikrotik-users/${editingId}/`,
        form
      );
    } else {
      await axios.post("http://127.0.0.1:8001/api/mikrotik-users/", form);
    }

    setForm({ username: "", email: "", address: "" });
    setEditingId(null);
    loadUsers();
  };

  // انتخاب کاربر برای ویرایش
  const editUser = (user) => {
    setEditingId(user.id);
    setForm({
      username: user.username,
      email: user.email,
      address: user.address || "",
    });
  };

  // حذف
  const deleteUser = async (id) => {
    await axios.delete(`http://127.0.0.1:8001/api/mikrotik-users/${id}/`);
    loadUsers();
  };

  return (
    <div className="users-container">
      <h2 className="users-title">مدیریت کاربران</h2>


      {/* فرم */}
      <div className="user-form">
        <input
          placeholder="نام کاربری"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          placeholder="ایمیل"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="آدرس (اختیاری)"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />

        <button onClick={saveUser}>
          {editingId ? "ویرایش کاربر" : "افزودن کاربر"}
        </button>
      </div>

      {/* جدول کاربران */}
      <table className="users-table">
        <thead>
          <tr>
            <th>نام کاربری</th>
            <th>ایمیل</th>
            <th>عملیات</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>
                <button className="btn-edit" onClick={() => editUser(user)}>
                  ویرایش
                </button>
                <button
                  className="btn-delete"
                  onClick={() => deleteUser(user.id)}
                >
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}