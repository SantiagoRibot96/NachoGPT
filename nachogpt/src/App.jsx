// src/App.jsx
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Chat from "./components/Chat";
import InputBox from "./components/InputBox";
import { getResponse } from "./utils/getResponse";
import "./App.css";

export default function App() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "¿Qué querés ahora? ¿No podes ir a molestar a otro chatbot nene? Estoy jugando" },
  ]);

  const handleSend = (input) => {
    const userMsg = { role: "user", text: input };

    setMessages((prev) => [...prev, userMsg]);

    // simular delay tipo ChatGPT
    setTimeout(() => {
      const botMsg = {
        role: "bot",
        text: getResponse(input),
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 800);
  };

  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <Chat messages={messages} />
        <InputBox onSend={handleSend} />
      </div>
    </div>
  );
}