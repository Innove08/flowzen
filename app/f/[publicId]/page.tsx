"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useChatStore } from "@/store/chatStore";
import { MessageList } from "@/components/chat/MessageList";
import { ChatInput } from "@/components/chat/ChatInput";
import { getFormByPublicIdAPI } from "@/services/mockApi";
import { Form } from "@/types";

export default function PublicFormPage() {
  const params = useParams();
  const publicId = params?.publicId as string;
  const { messages, isTyping, sendMessage, initializeConversation, resetChat } = useChatStore();
  const [form, setForm] = useState<Form | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const loadForm = async () => {
      try {
        setLoading(true);
        const fetchedForm = await getFormByPublicIdAPI(publicId);
        
        if (!fetchedForm) {
          setError("Form not found");
          setLoading(false);
          return;
        }
        
        if (fetchedForm.status !== "published") {
          setError("This form is not currently available");
          setLoading(false);
          return;
        }
        
        setForm(fetchedForm);
        await initializeConversation(publicId);
        setLoading(false);
      } catch (err) {
        setError("Failed to load form");
        setLoading(false);
      }
    };
    
    if (publicId) {
      resetChat();
      loadForm();
    }
  }, [publicId, initializeConversation, resetChat]);
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-secondary">Loading form...</p>
        </div>
      </div>
    );
  }
  
  if (error || !form) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-primary mb-2">
            {error || "Form not found"}
          </h1>
          <p className="text-secondary">
            The form you're looking for is not available.
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-border bg-bg py-4 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-lg font-semibold text-primary">{form.name}</h1>
          {form.description && (
            <p className="text-sm text-secondary mt-1">{form.description}</p>
          )}
        </div>
      </header>
      
      <MessageList messages={messages} isTyping={isTyping} />
      
      <ChatInput
        onSend={sendMessage}
        disabled={isTyping}
        placeholder="Type your response..."
        maxCharacters={1000}
      />
    </div>
  );
}
