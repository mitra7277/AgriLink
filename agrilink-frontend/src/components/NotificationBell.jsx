import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import api from "../services/api";

const socket = io("http://localhost:5000");

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) return;

    socket.emit("joinRoom", user.id);

    socket.on("notification", (msg) => {
      setNotifications((prev) => [{ message: msg, read: false }, ...prev]);
    });

    loadNotifications();

  }, []);

  const loadNotifications = async () => {
    const token = localStorage.getItem("token");
    const res = await api.get("/notifications", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNotifications(res.data);
  };

  return (
    <div style={{ position: "relative", marginRight: "20px" }}>
      <span style={{ fontSize: 24, cursor: "pointer" }}>🔔</span>
      {notifications.filter(n => !n.read).length > 0 && (
        <span style={{
          position: "absolute",
          top: -5,
          right: -5,
          background: "red",
          color: "white",
          padding: "2px 6px",
          borderRadius: "50%",
          fontSize: 12
        }}>
          {notifications.filter(n => !n.read).length}
        </span>
      )}
    </div>
  );
}
