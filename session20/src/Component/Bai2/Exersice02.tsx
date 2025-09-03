import React, { useState } from "react";

const UserProfile = () => {
  const [user, setUser] = useState({ name: "", email: "" });
  const [show, setShow] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShow(true);
  };

  return (
    <div
      style={{
        background: "#f5f5f5",
        padding: 20,
        borderRadius: 8,
        maxWidth: 400,
        margin: "0 auto",
      }}
    >
      <h2>Thông tin người dùng</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nhập tên"
          value={user.name}
          onChange={handleChange}
          style={{ display: "block", width: "100%", marginBottom: 10 }}
        />
        <input
          type="email"
          name="email"
          placeholder="Nhập email"
          value={user.email}
          onChange={handleChange}
          style={{ display: "block", width: "100%", marginBottom: 10 }}
        />
        <button
          type="submit"
          style={{
            background: "#4caf50",
            color: "#fff",
            border: "none",
            padding: "6px 16px",
            borderRadius: 4,
          }}
        >
          Gửi
        </button>
      </form>
      {show && (
        <div
          style={{
            background: "#e8f5e9",
            marginTop: 16,
            padding: 12,
            borderRadius: 4,
          }}
        >
          <div>Tên: {user.name}</div>
          <div>Email: {user.email}</div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
