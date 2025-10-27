import { useEffect, useState } from "react";
import ChatBot from "react-chatbot-kit";
import "react-chatbot-kit/build/main.css";

export default function PlaceChatBot({ place }) {
  const [messages, setMessages] = useState([
    { id: 1, message: `👋 ¡Hola! ¿Quieres saber más sobre ${place.name}?`, sender: "bot" },
  ]);

  const handleSend = (message) => {
    const newMessage = { id: Date.now(), message, sender: "user" };
    setMessages((prev) => [...prev, newMessage]);

    // Respuestas simples (podrías conectar una API RAG aquí)
    let botResponse = "";
    if (message.toLowerCase().includes("historia"))
      botResponse = place.description;
    else if (message.toLowerCase().includes("dónde"))
      botResponse = `📍 Se encuentra en las coordenadas ${place.latitude}, ${place.longitude}.`;
    else botResponse = "Puedo contarte sobre su historia, ubicación o curiosidades.";

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), message: botResponse, sender: "bot" },
      ]);
    }, 700);
  };

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-white border rounded-xl shadow-lg overflow-hidden">
      <div className="bg-blue-600 text-white p-2 font-semibold">Guía Virtual</div>
      <div className="p-2 h-64 overflow-y-auto text-sm">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`my-1 ${
              msg.sender === "bot"
                ? "text-left text-gray-700"
                : "text-right text-blue-700"
            }`}
          >
            {msg.message}
          </div>
        ))}
      </div>
      <input
        type="text"
        placeholder="Escribe algo..."
        className="border-t p-2 w-full text-sm focus:outline-none"
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.target.value.trim()) {
            handleSend(e.target.value);
            e.target.value = "";
          }
        }}
      />
    </div>
  );
}
