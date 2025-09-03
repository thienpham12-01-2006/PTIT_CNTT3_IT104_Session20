import React, { useState, useEffect } from "react";

export const Timer = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        background: "#f5f5f5",
        padding: 20,
        borderRadius: 8,
        maxWidth: 300,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h2>Bộ đếm thời gian</h2>
      <div style={{ fontSize: 32, fontWeight: "bold" }}>{count} giây</div>
    </div>
  );
};
