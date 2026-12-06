/* eslint-disable no-unused-vars */
import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import { io } from "socket.io-client";

export default function ChatRoom() {
  const { roomId } = useParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState("");
  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?._id;

  // ============= SOCKET CONNECTION =============
  useEffect(() => {
    socketRef.current = io("http://localhost:5000");

    socketRef.current.emit("joinRoom", roomId);

    socketRef.current.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socketRef.current.on("userTyping", (name) => {
      setTyping(`${name} is typing...`);
      setTimeout(() => setTyping(""), 2000);
    });

    loadMessages();

    return () => {
      socketRef.current.disconnect();
    };
  }, [roomId]);

  // Scroll bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ============= LOAD MESSAGES =============
  const loadMessages = async () => {
    try {
      const { data } = await api.get(`/chat/${roomId}`);
      setMessages(data);
    } catch (err) {
      console.error("Failed to load messages:", err);
    }
  };

  // ============= SEND MESSAGE =============
  const sendMessage = () => {
    if (!input.trim()) return;

    const msg = {
      roomId,
      senderId: userId,
      text: input,
    };

    socketRef.current.emit("sendMessage", msg);
    setInput("");
  };

  const handleTyping = () => {
    socketRef.current.emit("userTyping", {
      roomId,
      name: user?.name,
    });
  };

  return (
    <div className="pt-20 bg-green-50 min-h-screen flex flex-col">

      {/* TOP BAR */}
      <div className="bg-green-700 text-white p-4 shadow-md flex items-center gap-3 text-lg">
        💬 Chat  
        <span className="text-sm opacity-80 ml-2">{typing}</span>
      </div>

      {/* MESSAGES */}
      <div className="flex-1 p-4 overflow-y-auto">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`my-2 flex ${
              msg.sender === userId ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-2xl shadow text-sm 
                ${
                  msg.sender === userId
                    ? "bg-green-600 text-white rounded-br-none"
                    : "bg-white text-gray-800 border rounded-bl-none"
                }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        <div ref={bottomRef}></div>
      </div>

      {/* INPUT */}
      <div className="p-4 bg-white shadow-2xl flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleTyping}
          placeholder="Type message..."
          className="flex-1 border rounded-xl px-4 py-2 outline-none"
        />

        <button
          onClick={sendMessage}
          className="bg-green-600 text-white px-5 py-2 rounded-xl shadow hover:bg-green-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
