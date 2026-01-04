"use client";

import React from "react";
import { motion } from "framer-motion";
import { Message as MessageType } from "@/types";

interface MessageProps {
  message: MessageType;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isAI = message.role === "ai";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`flex ${isAI ? "justify-start" : "justify-end"} mb-4`}
    >
      <div
        className={`max-w-[80%] px-4 py-3 rounded-lg ${
          isAI
            ? "bg-surface text-primary"
            : "bg-accent text-white"
        }`}
      >
        <p className="text-base leading-relaxed whitespace-pre-wrap break-words">
          {message.content}
        </p>
      </div>
    </motion.div>
  );
};
