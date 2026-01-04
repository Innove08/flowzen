import { create } from "zustand";
import { ChatState, Message, Conversation } from "@/types";
import { sendChatMessageAPI, startConversationAPI } from "@/services/mockApi";

interface ChatStoreState extends ChatState {
  initializeConversation: (publicId: string) => Promise<void>;
}

export const useChatStore = create<ChatStoreState>((set, get) => ({
  messages: [],
  isTyping: false,
  conversation: null,

  initializeConversation: async (publicId: string) => {
    try {
      const conversation = await startConversationAPI(publicId);
      set({
        conversation,
        messages: conversation.messages,
        isTyping: false,
      });
    } catch (error) {
      console.error("Failed to initialize conversation:", error);
    }
  },

  sendMessage: async (content: string) => {
    const { conversation } = get();
    
    if (!conversation || !content.trim()) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      content: content.trim(),
      timestamp: new Date().toISOString(),
    };

    set((state) => ({
      messages: [...state.messages, userMessage],
      isTyping: true,
    }));

    try {
      const aiMessage = await sendChatMessageAPI(conversation.id, content.trim());
      
      set((state) => ({
        messages: [...state.messages, aiMessage],
        isTyping: false,
      }));
    } catch (error) {
      console.error("Failed to send message:", error);
      set({ isTyping: false });
    }
  },

  resetChat: () => {
    set({
      messages: [],
      isTyping: false,
      conversation: null,
    });
  },
}));
