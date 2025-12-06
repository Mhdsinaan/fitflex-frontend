import React, { useState } from "react";
import { useChat } from "./ChatContext";
const ChatWindow = ({ receiverId }) => {
  const { connection, messages } = useChat();
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (connection && input) {
      try {
        await connection.invoke("SendMessageToUser", receiverId, input);
        setInput("");
      } catch (err) {
        console.log("Send message error:", err);
      }
    }
  };

  return (
    <div className="p-4 border rounded shadow w-80">
      <div className="h-64 overflow-y-auto border p-2 mb-2">
        {messages.map((msg, i) => (
          <div key={i} className={`mb-1 ${msg.senderId === receiverId ? 'text-left' : 'text-right'}`}>
            <span className="bg-gray-200 rounded p-1">{msg.message}</span>
          </div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        className="border p-1 w-full mb-2"
        placeholder="Type a message..."
      />
      <button onClick={sendMessage} className="bg-blue-500 text-white px-2 py-1 w-full">
        Send
      </button>
    </div>
  );
};

export default ChatWindow;
