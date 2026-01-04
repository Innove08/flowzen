import { useChatStore } from "@/store/chatStore";

export const useChat = () => {
  const {
    messages,
    isTyping,
    conversation,
    sendMessage,
    initializeConversation,
    resetChat,
  } = useChatStore();
  
  return {
    messages,
    isTyping,
    conversation,
    sendMessage,
    initializeConversation,
    resetChat,
  };
};
