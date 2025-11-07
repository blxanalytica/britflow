import React, { useState } from "react";
import { Paperclip, Image, Search, Mic, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const quickSuggestions = [
  "Compare London vs Manchester rent",
  "Find verified rooms near city centre",
  "Check visa requirements for skilled workers",
  "NHS hospitals with A&E nearby",
];

export default function PersistentComposer({ onSubmit, isProcessing }) {
  const [message, setMessage] = useState("");
  const [isFocused, setIsFocused] = useState(false);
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
    if (e.key === "Escape") {
      e.target.blur();
      setIsFocused(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setMessage(suggestion);
    setIsFocused(true);
  };

  return (
    <div className="sticky bottom-0 z-40 pb-[env(safe-area-inset-bottom,0px)]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <motion.div
          animate={{
            y: isFocused ? -4 : 0,
          }}
          transition={{ duration: 0.2 }}
        >
          <form onSubmit={handleSubmit}>
            <div
              className="rounded-2xl border border-white/12 transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(40px)",
                WebkitBackdropFilter: "blur(40px)",
                boxShadow: isFocused
                  ? "0 12px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 0 2px rgba(6,182,212,0.3)"
                  : "0 8px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-center gap-3 p-3">
                {/* Actions */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={isProcessing}
                    className="p-2 rounded-lg hover:bg-white/10 transition-all group disabled:opacity-50"
                  >
                    <Paperclip className="w-4 h-4 text-white/60 group-hover:text-white/90" />
                  </button>
                  <button
                    type="button"
                    disabled={isProcessing}
                    className="p-2 rounded-lg hover:bg-white/10 transition-all group disabled:opacity-50"
                  >
                    <Image className="w-4 h-4 text-white/60 group-hover:text-white/90" />
                  </button>
                  <button
                    type="button"
                    disabled={isProcessing}
                    className="p-2 rounded-lg hover:bg-white/10 transition-all group disabled:opacity-50"
                  >
                    <Search className="w-4 h-4 text-white/60 group-hover:text-white/90" />
                  </button>
                </div>

                {/* Input */}
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                  placeholder={isProcessing ? "Analyzing…" : "Message AI Chat…"}
                  disabled={isProcessing}
                  className="flex-1 bg-transparent text-white placeholder:text-white/50 outline-none text-sm disabled:opacity-50"
                  style={{
                    boxShadow: isFocused ? "0 0 0 2px rgba(6,182,212,0.45), 0 0 0 6px rgba(6,182,212,0.15)" : "none",
                  }}
                />

                {/* Mic and Send */}
                <button
                  type="button"
                  onClick={() => setIsListening(!isListening)}
                  disabled={isProcessing}
                  className="relative p-2 rounded-lg hover:bg-white/10 transition-all group disabled:opacity-50"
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
                      isListening ? "text-cyan-400" : "text-white/60 group-hover:text-white/90"
                    }`}
                  />
                </button>

                <button
                  type="submit"
                  disabled={!message.trim() || isProcessing}
                  className="p-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4 text-cyan-400" />
                </button>
              </div>

              {/* Processing indicator */}
              {isProcessing && (
                <div className="px-3 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                          className="w-1.5 h-1.5 rounded-full bg-cyan-400"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-white/60">Processing your request…</span>
                  </div>
                </div>
              )}
            </div>
          </form>

          {/* Quick suggestions */}
          <AnimatePresence>
            {isFocused && !isProcessing && !message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="mt-2 flex flex-wrap gap-2"
              >
                {quickSuggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="rounded-full border border-white/12 px-3 py-1.5 text-sm text-white/80 hover:text-white hover:bg-white/8 transition-all"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      backdropFilter: "blur(20px)",
                    }}
                  >
                    {suggestion}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Helper text */}
        <p className="text-center text-xs text-white/40 mt-3">
          Policy-aware answers with citations. Data handling follows your session settings.
        </p>
      </div>
    </div>
  );
}