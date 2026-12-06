import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";
import api from "../services/api";

export default function ChatPage() {
  const { roomId } = useParams();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [typingUser, setTypingUser] = useState(null);

  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const senderId = user?._id || user?.id; // ⭐ unified sender id

  // Load previous chat history
  const loadMessages = async () => {
    try {
      const res = await api.get(`/chat/${roomId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(res.data);
    } catch (err) {
      console.log("Chat load error:", err);
    }
  };

  // Initialize socket connection
  useEffect(() => {
    loadMessages();

    const socket = io("http://localhost:5000");
    socketRef.current = socket;

    socket.emit("joinRoom", roomId);

    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
      setTypingUser(null);
    });

    socket.on("userTyping", (name) => {
      if (name !== user?.name) {
        setTypingUser(name);
        setTimeout(() => setTypingUser(null), 2000);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [roomId]);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Send message
  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    socketRef.current.emit("sendMessage", {
      roomId,
      senderId: senderId, // ⭐ fixed
      text,
    });

    setText("");
  };

  // Typing event
  const handleTyping = (e) => {
    const value = e.target.value;
    setText(value);

    if (value.trim().length > 0) {
      socketRef.current.emit("userTyping", {
        roomId,
        name: user?.name || "User",
      });
    }
  };

  // Check if message belongs to logged user
  const isMine = (msg) => {
    const msgSender = msg.sender?._id || msg.sender;
    return String(msgSender) === String(senderId);
  };

  const formatTime = (iso) => {
    if (!iso) return "";
    return new Date(iso).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div
      style={{
        padding: 20,
        minHeight: "100vh",
        background: "#f1f8e9",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 700,
          borderRadius: 12,
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          background: "white",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            padding: "12px 16px",
            background: "#1b5e20",
            color: "white",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <h3 style={{ margin: 0 }}>Chat Room</h3>
          <small>Room ID: {roomId}</small>
        </div>

        {/* MESSAGES */}
        <div
          style={{
            flex: 1,
            padding: "10px 12px",
            background: "#e8f5e9",
            overflowY: "auto",
          }}
        >
          {messages.length === 0 && (
            <p style={{ textAlign: "center", color: "#666" }}>
              No messages yet. Start a conversation 👋
            </p>
          )}

          {messages.map((msg) => (
            <div
              key={msg._id}
              style={{
                display: "flex",
                justifyContent: isMine(msg) ? "flex-end" : "flex-start",
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  maxWidth: "70%",
                  padding: "6px 10px",
                  borderRadius: 10,
                  background: isMine(msg) ? "#c5e1a5" : "#ffffff",
                  border: "1px solid #ddd",
                }}
              >
                <small style={{ color: "#555", fontSize: 11 }}>
                  {msg.sender?.name || (isMine(msg) ? "You" : "User")}
                </small>
                <div style={{ fontSize: 14 }}>{msg.text}</div>
                <div
                  style={{
                    textAlign: "right",
                    fontSize: 10,
                    marginTop: 2,
                    color: "#777",
                  }}
                >
                  {formatTime(msg.createdAt)}
                </div>
              </div>
            </div>
          ))}

          <div ref={bottomRef} />
        </div>

        {/* TYPING INDICATOR */}
        {typingUser && (
          <div
            style={{
              padding: "5px 12px",
              background: "#f1f8e9",
              color: "#777",
              fontSize: 12,
            }}
          >
            {typingUser} is typing…
          </div>
        )}

        {/* INPUT */}
        <form
          onSubmit={handleSend}
          style={{
            padding: 10,
            borderTop: "1px solid #ccc",
            display: "flex",
            gap: 8,
          }}
        >
          <input
            value={text}
            onChange={handleTyping}
            placeholder="Type a message..."
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 20,
              border: "1px solid #ccc",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              background: "#2e7d32",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
