import React, { useEffect, useState, useContext } from "react";
import { HubConnectionBuilder, LogLevel } from "@microsoft/signalr";

function UserMessage() {
  const { connection, userId } = useContext(ChatContext); 
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [receiverId, setReceiverId] = useState(""); 

  useEffect(() => {
    if (!connection) return;

    connection.on("ReceiveMessage", (senderId, message) => {
      setMessages((prev) => [...prev, { from: senderId, text: message }]);
    });

    return () => {
      connection.off("ReceiveMessage");
    };
  }, [connection]);

  const sendMessage = async () => {
    if (!newMessage || !receiverId) return;

    try {
      await connection.invoke("SendMessageToUser", receiverId, newMessage);
      setMessages([...messages, { from: userId, text: newMessage }]);
      setNewMessage("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow p-4">
      <h3 className="text-xl font-bold mb-4">Chat with Trainer</h3>

      {/* Input for Trainer ID */}
      <input
        type="text"
        placeholder="Enter Trainer ID"
        value={receiverId}
        onChange={(e) => setReceiverId(e.target.value)}
        className="mb-3 p-2 border rounded-lg"
      />

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-2 mb-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-2 rounded-lg max-w-xs ${
              msg.from === userId ? "bg-orange-100 self-end" : "bg-gray-100 self-start"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Send Message */}
      <div className="flex space-x-2">
        <input
          type="text"
          placeholder="Type your message..."
          className="flex-1 p-2 border rounded-lg"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button
          onClick={sendMessage}
          className="bg-orange-500 text-white px-4 rounded-lg hover:bg-orange-600"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default UserMessage;
