import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FormField({
  label,
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  error,
  required = false,
  showPasswordToggle = false,
  halfWidth = false,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const inputType = showPasswordToggle && showPassword ? "text" : type;

  return (
    <div className={halfWidth ? "flex-1" : "w-full"}>
      {label && (
        <label className="block text-sm font-medium text-gray-900 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        <input
          type={inputType}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            w-full h-14 px-5 rounded-full text-base
            bg-gray-50 border-2 transition-all duration-200
            placeholder:text-gray-400
            focus:outline-none focus:bg-white
            ${error 
              ? "border-red-500 focus:border-red-500" 
              : isFocused
                ? "border-cyan-500 shadow-[0_0_0_3px_rgba(6,182,212,0.15)]"
                : "border-gray-200 hover:border-gray-300"
            }
          `}
        />
        
        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        )}
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-red-600 mt-1.5 ml-4"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}