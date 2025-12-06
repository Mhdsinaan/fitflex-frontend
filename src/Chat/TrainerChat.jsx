import React, { useState } from "react";
import { useChat } from "../Chat/ChatContext";

export default function TrainerChat({ users }) {
  const { messages, sendMessage } = useChat();
  const [selectedUser, setSelectedUser] = useState(users[0]?.id || "");
  const [newMessage, setNewMessage] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUser) return;
    sendMessage(selectedUser, newMessage);
    setNewMessage("");
  };

  // Filter messages for selected user
  const chatMessages = messages.filter(
    msg => msg.senderId === selectedUser || (msg.senderId === "me" && msg.receiverId === selectedUser)
  );

  return (
    <div className="flex w-full max-w-4xl mx-auto border rounded overflow-hidden">
      {/* Sidebar: List of users */}
      <div className="w-1/3 border-r p-2 bg-gray-100">
        <h2 className="font-bold mb-2">Users</h2>
        {users.map(user => (
          <div
            key={user.id}
            onClick={() => setSelectedUser(user.id)}
            className={`p-2 rounded mb-1 cursor-pointer ${
              selectedUser === user.id ? "bg-blue-200" : "hover:bg-gray-200"
            }`}
          >
            {user.name}
          </div>
        ))}
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col p-2">
        <h2 className="font-bold mb-2">Chat with {users.find(u => u.id === selectedUser)?.name}</h2>
        <div className="flex-1 overflow-y-auto border p-2 mb-2">
          {chatMessages.map((msg, index) => (
            <div
              key={index}
              className={`mb-2 p-2 rounded ${
                msg.senderId === "me" ? "bg-green-200 self-end" : "bg-gray-200"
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
          <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
