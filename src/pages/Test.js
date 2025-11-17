import React, { useEffect, useState } from "react";

export default function Test() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const socket = new WebSocket("ws://127.0.0.1:8001/ws/usage/");

    socket.onopen = () => {
      console.log("✅ WebSocket وصل شد");
      socket.send(JSON.stringify({ message: "سلام از فرانت!" }));
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setMessages((prev) => [...prev, data.message]);
    };

    socket.onclose = () => console.log("❌ ارتباط قطع شد");

    return () => socket.close();
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h2>📡 WebSocket Test Page</h2>
      {messages.map((msg, i) => (
        <p key={i}>{msg}</p>
      ))}
    </div>
  );
}