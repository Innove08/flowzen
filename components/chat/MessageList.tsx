"use client";

import React, { useRef, useEffect } from "react";
import { Message } from "./Message";
import { TypingIndicator } from "./TypingIndicator";
import { Message as MessageType } from "@/types";

interface MessageListProps {
  messages: MessageType[];
  isTyping: boolean;
}

export const MessageList: React.FC<MessageListProps> = ({ messages, isTyping }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);
  
  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      <div className="max-w-2xl mx-auto">
        {messages.length === 0 && !isTyping && (
          <div className="text-center text-secondary py-12">
            <p>Start the conversation...</p>
          </div>
        )}
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};
