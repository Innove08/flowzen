"use client";

import React, { useState, useRef, useEffect, KeyboardEvent } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
  maxCharacters?: number;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSend,
  disabled = false,
  placeholder = "Type your message...",
  maxCharacters = 1000,
}) => {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [message]);
  
  const handleSend = () => {
    const trimmedMessage = message.trim();
    if (trimmedMessage && !disabled) {
      onSend(trimmedMessage);
      setMessage("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };
  
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  
  const characterCount = message.length;
  const isOverLimit = characterCount > maxCharacters;
  
  return (
    <div className="border-t border-border bg-bg">
      <div className="max-w-2xl mx-auto p-4">
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className="w-full px-4 py-3 pr-24 bg-surface border border-border rounded-lg text-primary placeholder-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ maxHeight: "150px" }}
          />
          <div className="absolute right-2 bottom-2 flex items-center space-x-2">
            {maxCharacters && (
              <span
                className={`text-xs ${
                  isOverLimit ? "text-error" : "text-secondary"
                }`}
              >
                {characterCount}/{maxCharacters}
              </span>
            )}
            <button
              onClick={handleSend}
              disabled={disabled || !message.trim() || isOverLimit}
              className="px-4 py-2 bg-accent text-white rounded-md hover:bg-indigo-600 active:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium"
            >
              Send
            </button>
          </div>
        </div>
        <p className="text-xs text-secondary mt-2">
          Press <kbd className="px-1.5 py-0.5 bg-surface rounded border border-border">Enter</kbd> to send,{" "}
          <kbd className="px-1.5 py-0.5 bg-surface rounded border border-border">Shift + Enter</kbd> for new line
        </p>
      </div>
    </div>
  );
};
