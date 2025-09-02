import { useState } from "react";
import { motion } from "framer-motion";

const missions = [
  "Haz que el novio consiga un selfie con alguien vestido de rojo 📸",
  "Baila con un camarero durante 10 segundos 💃",
  "Habla con un desconocido y convéncelo de cantar contigo 🎤",
  "Pide una bebida inventándote el nombre 🍹",
  "Consigue que un grupo de desconocidos grite '¡Viva el novio!' 🙌",
  "Haz que alguien del grupo se ponga una servilleta en la cabeza 👑",
  "Que el novio consiga un número de teléfono (real o falso) 📱",
  "Haz una conga con al menos 5 personas 🕺",
  "Pide al DJ o al camarero que felicite al novio con el micro 🎧",
  "Consigue que el novio baile encima de una silla (seguro) 🪑"
];

export default function Chat() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "¡Bienvenido a la despedida! 🎉 Escribe 'dame misión' para empezar." }
  ]);

  const [input, setInput] = useState("");

  const handleSend = (text:string) => {
    if (!text) return;
    const newMessages = [...messages, { sender: "user", text }];

    if (text.toLowerCase().includes("dame misión")) {
      const randomMission = missions[Math.floor(Math.random() * missions.length)];
      newMessages.push({ sender: "bot", text: randomMission });
    } else {
      newMessages.push({ sender: "bot", text: "Escribe 'dame misión' para recibir un reto 😉" });
    }

    setMessages(newMessages);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex flex-col items-center justify-center p-4">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg text-center"
      >
        🎉 LA PRINCESS SE HACE REINA  🎉
      </motion.h1>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: msg.sender === "bot" ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`p-3 rounded-xl max-w-[80%] ${
                msg.sender === "bot"
                  ? "bg-gradient-to-r from-pink-500 to-orange-400 text-white self-start"
                  : "bg-gray-200 text-gray-900 self-end"
              }`}
            >
              {msg.text}
            </motion.div>
          ))}
        </div>
        <div className="p-3 border-t flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe aquí..."
            className="flex-1 px-3 py-2 rounded-xl border focus:outline-none"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend(input);
                setInput("");
              }
            }}
          />
          <button
            onClick={() => {
              handleSend(input);
              setInput("");
            }}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl font-semibold"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}
