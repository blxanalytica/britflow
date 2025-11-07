import React from "react";
import { motion } from "framer-motion";

export default function SocialButtons() {
  return (
    <div className="space-y-3">
      <motion.button
        type="button"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="w-full h-12 rounded-full border-2 border-gray-200 bg-white hover:bg-gray-50 transition-all flex items-center justify-center gap-2 font-medium text-sm text-gray-700"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M19.8 10.2273C19.8 9.51819 19.7364 8.83637 19.6182 8.18182H10.2V12.05H15.5818C15.3455 13.3 14.6091 14.3591 13.5091 15.0682V17.5773H16.7909C18.7364 15.8364 19.8 13.2727 19.8 10.2273Z" fill="#4285F4"/>
          <path d="M10.2 20C12.9 20 15.1727 19.1045 16.7909 17.5773L13.5091 15.0682C12.5909 15.6682 11.4182 16.0227 10.2 16.0227C7.59545 16.0227 5.38182 14.2636 4.56364 11.9H1.16364V14.4909C2.77273 17.6909 6.24545 20 10.2 20Z" fill="#34A853"/>
          <path d="M4.56364 11.9C4.36364 11.3 4.25 10.6591 4.25 10C4.25 9.34091 4.36364 8.7 4.56364 8.1V5.50909H1.16364C0.490909 6.85909 0.1 8.38636 0.1 10C0.1 11.6136 0.490909 13.1409 1.16364 14.4909L4.56364 11.9Z" fill="#FBBC05"/>
          <path d="M10.2 3.97727C11.5364 3.97727 12.7273 4.43182 13.6636 5.32727L16.5636 2.42727C15.1682 1.13636 12.8955 0.318182 10.2 0.318182C6.24545 0.318182 2.77273 2.62727 1.16364 5.50909L4.56364 8.1C5.38182 5.73636 7.59545 3.97727 10.2 3.97727Z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </motion.button>

      <motion.button
        type="button"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="w-full h-12 rounded-full border-2 border-gray-200 bg-white hover:bg-gray-50 transition-all flex items-center justify-center gap-2 font-medium text-sm text-gray-700"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M20 10C20 4.47715 15.5229 0 10 0C4.47715 0 0 4.47715 0 10C0 14.9912 3.65684 19.1283 8.4375 19.8785V12.8906H5.89844V10H8.4375V7.79688C8.4375 5.29063 9.93047 3.90625 12.2146 3.90625C13.3084 3.90625 14.4531 4.10156 14.4531 4.10156V6.5625H13.1922C11.95 6.5625 11.5625 7.3334 11.5625 8.125V10H14.3359L13.8926 12.8906H11.5625V19.8785C16.3432 19.1283 20 14.9912 20 10Z" fill="#1877F2"/>
        </svg>
        Continue with Facebook
      </motion.button>
    </div>
  );
}