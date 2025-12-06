import React, { createContext, useContext, useState, useEffect } from "react";
import * as signalR from "@microsoft/signalr";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [connection, setConnection] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token"); // JWT token

    const newConnection = new signalR.HubConnectionBuilder()
      .withUrl("https://localhost:7080/chatHub", {
        accessTokenFactory: () => token,
      })
      .withAutomaticReconnect()
      .build();

    const startConnection = async () => {
      try {
        await newConnection.start();
        console.log("Connected to SignalR Hub");
      } catch (err) {
        console.error("SignalR connection error:", err);
      }
    };

    startConnection();

    newConnection.on("ReceiveMessage", (senderId, message) => {
      setMessages(prev => [...prev, { senderId, message }]);
    });

    setConnection(newConnection);

    return () => {
      newConnection.stop();
    };
  }, []);

  const sendMessage = async (receiverId, message) => {
    if (connection) {
      try {
        await connection.invoke("SendMessageToUser", receiverId, message);
        setMessages(prev => [...prev, { senderId: "me", message }]);
      } catch (err) {
        console.error("Send message error:", err);
      }
    }
  };

  return (
    <ChatContext.Provider value={{ connection, messages, sendMessage, setMessages }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);
