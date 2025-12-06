import React, { useState, useEffect } from "react";
import { useChat } from "../Chat/ChatContext";

function TrainerMessage() {
  const { connection, messages, setMessages } = useChat();
  const [input, setInput] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);

  // Fetch assigned users
  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem("token");
      const res = await fetch("https://localhost:5001/api/trainer/assignedUsers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUsers(data);
    };
    fetchUsers();
  }, []);

  // Handle receiving messages from SignalR
  useEffect(() => {
    if (!connection) return;

    connection.on("ReceiveMessage", (senderId, message) => {
      setMessages(prev => [...prev, { senderId, message }]);
    });

    return () => connection.off("ReceiveMessage");
  }, [connection, setMessages]);

  const sendMessage = async () => {
    if (!selectedUser || !input) return;

    try {
      await connection.invoke("SendMessageToUser", selectedUser.id, input);
      setMessages(prev => [...prev, { senderId: "trainer", message: input }]);
      setInput("");
    } catch (err) {
      console.log(err);
    }
  };

  const chatMessages = selectedUser
    ? messages.filter(m => m.senderId === selectedUser.id || m.senderId === "trainer")
    : [];

  return (
    <div className="flex h-[80vh]">
      {/* Users List */}
      <div className="w-1/4 border-r p-2 overflow-y-auto">
        <h2 className="font-bold mb-2">Users</h2>
        {users.map(user => (
          <div
            key={user.id}
            onClick={() => setSelectedUser(user)}
            className={`p-2 cursor-pointer rounded mb-1 ${selectedUser?.id === user.id ? 'bg-blue-200' : 'hover:bg-gray-200'}`}
          >
            {user.fullName}
          </div>
        ))}
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col p-2">
        <div className="flex-1 overflow-y-auto border p-2 mb-2">
          {selectedUser ? (
            chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`mb-1 ${msg.senderId === selectedUser.id ? "text-left" : "text-right"}`}
              >
                <span className="bg-gray-200 rounded p-1">{msg.message}</span>
              </div>
            ))
          ) : (
            <div className="text-gray-500">Select a user to start chat</div>
          )}
        </div>

        {selectedUser && (
          <div className="flex">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              className="border p-2 flex-1"
              placeholder="Type a message..."
            />
            <button onClick={sendMessage} className="bg-blue-500 text-white px-4 ml-2 rounded">
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default TrainerMessage;
