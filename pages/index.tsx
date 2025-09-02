import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex flex-col items-center justify-center p-6">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-lg text-center"
      >
        🎉 LA PRINCESS SE HACE REINA 🎉
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-xl md:text-2xl text-white mt-6 text-center max-w-2xl"
      >
        Bienvenido a la misión final 🚀. Pulsa el botón para comenzar con los retos.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-10"
      >
        <Link
          href="/chat"
          className="bg-white text-purple-600 font-bold text-xl px-8 py-4 rounded-2xl shadow-lg hover:scale-105 transition-transform"
        >
          👉 Entrar al Chatbot 🎉
        </Link>
      </motion.div>
    </div>
  );
}
