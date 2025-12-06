import React, { useState } from "react";
import { useChat } from "../Chat/ChatContext";

export default function UserChat({ trainerId }) {
  const { messages, sendMessage } = useChat();
  const [newMessage, setNewMessage] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    sendMessage(trainerId, newMessage);
    setNewMessage("");
  };

  // Filter messages for this trainer
  const chatMessages = messages.filter(
    msg => msg.senderId === trainerId || msg.senderId === "me"
  );

  return (
    <div className="border p-4 rounded w-full max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Chat with Trainer</h2>
      <div className="h-64 overflow-y-auto border p-2 mb-4">
        {chatMessages.map((msg, index) => (
          <div
            key={index}
            className={`mb-2 p-2 rounded ${
              msg.senderId === "me" ? "bg-blue-200 self-end" : "bg-gray-200"
            }`}
          >
            {msg.message}
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          className="flex-1 border rounded p-2"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Send
        </button>
      </form>
    </div>
  );
}
