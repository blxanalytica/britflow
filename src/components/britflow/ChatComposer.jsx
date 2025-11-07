import React, { useState } from "react";
import { Paperclip, Image, Search, Mic } from "lucide-react";
import { motion } from "framer-motion";

export default function ChatComposer({ onSubmit, isProcessing }) {
  const [message, setMessage] = useState("");
  const [isListening, setIsListening] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isProcessing) {
      onSubmit(message);
      setMessage("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <motion.div
      animate={{
        scale: isProcessing ? 0.95 : 1,
        opacity: isProcessing ? 0.7 : 1,
      }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-4xl mx-auto px-4"
    >
      <form onSubmit={handleSubmit}>
        <div
          className="relative rounded-2xl border border-white/10 overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(24px)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
        >
          <div className="flex items-center gap-3 px-4 py-3">
            {/* Attachment buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="p-2 rounded-lg hover:bg-white/10 transition-all group"
                disabled={isProcessing}
              >
                <Paperclip className="w-4 h-4 text-gray-400 group-hover:text-white" />
              </button>
              <button
                type="button"
                className="p-2 rounded-lg hover:bg-white/10 transition-all group"
                disabled={isProcessing}
              >
                <Image className="w-4 h-4 text-gray-400 group-hover:text-white" />
              </button>
              <button
                type="button"
                className="p-2 rounded-lg hover:bg-white/10 transition-all group"
                disabled={isProcessing}
              >
                <Search className="w-4 h-4 text-gray-400 group-hover:text-white" />
              </button>
            </div>

            {/* Input field */}
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Message AI Chat..."
              disabled={isProcessing}
              className="flex-1 bg-transparent text-white placeholder:text-gray-500 outline-none text-sm disabled:opacity-50"
            />

            {/* Voice button */}
            <button
              type="button"
              onClick={() => setIsListening(!isListening)}
              disabled={isProcessing}
              className="relative p-2 rounded-lg hover:bg-white/10 transition-all group"
            >
              {isListening && (
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 rounded-lg bg-cyan-500/30"
                />
              )}
              <Mic
                className={`w-4 h-4 ${
                  isListening ? "text-cyan-400" : "text-gray-400 group-hover:text-white"
                }`}
              />
            </button>

            {/* Waveform visualization when listening */}
            {isListening && (
              <div className="flex items-center gap-1 ml-2">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      height: ["4px", "16px", "4px"],
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                    className="w-0.5 bg-cyan-400 rounded-full"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </form>

      {/* Helper text */}
      <p className="text-center text-xs text-gray-500 mt-3">
        Cited, policy-aware answers. Data handling follows your session settings; saving is opt-in.
      </p>
    </motion.div>
  );
}