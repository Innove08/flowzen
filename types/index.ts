export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Form {
  id: string;
  name: string;
  description: string;
  publicId: string;
  status: "draft" | "published" | "archived";
  responseCount: number;
  createdAt: string;
  updatedAt: string;
  schema: FormSchema;
  aiBehavior: AIBehavior;
}

export interface FormSchema {
  fields: FormField[];
}

export interface FormField {
  id: string;
  name: string;
  type: "text" | "email" | "number" | "select" | "multiselect" | "date" | "boolean";
  label: string;
  required: boolean;
  options?: string[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    message?: string;
  };
}

export interface AIBehavior {
  tone: "friendly" | "professional" | "casual" | "formal";
  maxQuestions: number;
  greeting?: string;
  thanksMessage?: string;
  clarifyAmbiguousAnswers: boolean;
  allowSkipping: boolean;
  collectEmail: boolean;
}

export interface Message {
  id: string;
  role: "ai" | "user";
  content: string;
  timestamp: string;
  fieldId?: string;
}

export interface Conversation {
  id: string;
  formId: string;
  messages: Message[];
  currentFieldIndex: number;
  isComplete: boolean;
  responses: Record<string, any>;
  startedAt: string;
  completedAt?: string;
}

export interface FormResponse {
  id: string;
  formId: string;
  conversationId: string;
  data: Record<string, any>;
  submittedAt: string;
  duration: number;
}

export interface CreateFormData {
  name: string;
  description: string;
  schema: FormSchema;
  aiBehavior: AIBehavior;
}

export interface ChatState {
  messages: Message[];
  isTyping: boolean;
  conversation: Conversation | null;
  sendMessage: (content: string) => Promise<void>;
  resetChat: () => void;
}

export interface FormState {
  forms: Form[];
  currentForm: Form | null;
  isLoading: boolean;
  error: string | null;
  fetchForms: () => Promise<void>;
  fetchFormById: (id: string) => Promise<void>;
  createForm: (data: CreateFormData) => Promise<Form>;
  updateForm: (id: string, data: Partial<Form>) => Promise<void>;
  deleteForm: (id: string) => Promise<void>;
}
