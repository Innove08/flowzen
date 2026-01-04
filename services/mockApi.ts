import { Form, FormResponse, CreateFormData, Message, Conversation } from "@/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const MOCK_FORMS: Form[] = [
  {
    id: "1",
    name: "Customer Feedback Survey",
    description: "Collect feedback from customers about their experience",
    publicId: "customer-feedback-2024",
    status: "published",
    responseCount: 127,
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
    schema: {
      fields: [
        {
          id: "name",
          name: "name",
          type: "text",
          label: "What's your name?",
          required: true,
        },
        {
          id: "email",
          name: "email",
          type: "email",
          label: "What's your email address?",
          required: true,
        },
        {
          id: "satisfaction",
          name: "satisfaction",
          type: "select",
          label: "How satisfied are you with our service?",
          required: true,
          options: ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied", "Very Dissatisfied"],
        },
        {
          id: "feedback",
          name: "feedback",
          type: "text",
          label: "What can we improve?",
          required: false,
        },
      ],
    },
    aiBehavior: {
      tone: "friendly",
      maxQuestions: 4,
      greeting: "Hi! Thanks for taking the time to share your feedback with us.",
      thanksMessage: "Thank you so much! Your feedback helps us improve.",
      clarifyAmbiguousAnswers: true,
      allowSkipping: true,
      collectEmail: true,
    },
  },
  {
    id: "2",
    name: "Job Application Form",
    description: "Pre-screening questions for job applicants",
    publicId: "job-application-dev",
    status: "published",
    responseCount: 43,
    createdAt: "2024-01-10T14:30:00Z",
    updatedAt: "2024-01-12T09:15:00Z",
    schema: {
      fields: [
        {
          id: "fullname",
          name: "fullname",
          type: "text",
          label: "What's your full name?",
          required: true,
        },
        {
          id: "email",
          name: "email",
          type: "email",
          label: "What's the best email to reach you?",
          required: true,
        },
        {
          id: "experience",
          name: "experience",
          type: "number",
          label: "How many years of experience do you have?",
          required: true,
          validation: {
            min: 0,
            max: 50,
          },
        },
        {
          id: "availability",
          name: "availability",
          type: "select",
          label: "When can you start?",
          required: true,
          options: ["Immediately", "2 weeks", "1 month", "2+ months"],
        },
      ],
    },
    aiBehavior: {
      tone: "professional",
      maxQuestions: 4,
      greeting: "Welcome! Let's start with a few quick questions about your background.",
      thanksMessage: "Thank you! We'll review your application and get back to you soon.",
      clarifyAmbiguousAnswers: true,
      allowSkipping: false,
      collectEmail: true,
    },
  },
  {
    id: "3",
    name: "Event Registration",
    description: "Register attendees for upcoming events",
    publicId: "event-reg-2024",
    status: "published",
    responseCount: 89,
    createdAt: "2024-01-05T08:00:00Z",
    updatedAt: "2024-01-18T16:45:00Z",
    schema: {
      fields: [
        {
          id: "name",
          name: "name",
          type: "text",
          label: "What's your name?",
          required: true,
        },
        {
          id: "email",
          name: "email",
          type: "email",
          label: "What's your email?",
          required: true,
        },
        {
          id: "dietary",
          name: "dietary",
          type: "multiselect",
          label: "Any dietary restrictions?",
          required: false,
          options: ["Vegetarian", "Vegan", "Gluten-free", "Dairy-free", "None"],
        },
      ],
    },
    aiBehavior: {
      tone: "casual",
      maxQuestions: 3,
      greeting: "Hey there! Excited to have you join us. Let's get you registered!",
      thanksMessage: "Awesome! You're all set. See you at the event!",
      clarifyAmbiguousAnswers: false,
      allowSkipping: true,
      collectEmail: true,
    },
  },
  {
    id: "4",
    name: "Product Waitlist",
    description: "Collect emails for product launch waitlist",
    publicId: "waitlist-beta",
    status: "draft",
    responseCount: 0,
    createdAt: "2024-01-20T11:20:00Z",
    updatedAt: "2024-01-20T11:20:00Z",
    schema: {
      fields: [
        {
          id: "email",
          name: "email",
          type: "email",
          label: "What's your email?",
          required: true,
        },
        {
          id: "usecase",
          name: "usecase",
          type: "text",
          label: "What would you use our product for?",
          required: false,
        },
      ],
    },
    aiBehavior: {
      tone: "friendly",
      maxQuestions: 2,
      greeting: "Welcome! Join our waitlist and be the first to know when we launch.",
      thanksMessage: "You're on the list! We'll notify you as soon as we're ready.",
      clarifyAmbiguousAnswers: false,
      allowSkipping: true,
      collectEmail: true,
    },
  },
];

export const getFormsListAPI = async (): Promise<Form[]> => {
  await delay(300);
  return [...MOCK_FORMS];
};

export const getFormByIdAPI = async (id: string): Promise<Form | null> => {
  await delay(200);
  const form = MOCK_FORMS.find((f) => f.id === id);
  return form ? { ...form } : null;
};

export const getFormByPublicIdAPI = async (publicId: string): Promise<Form | null> => {
  await delay(200);
  const form = MOCK_FORMS.find((f) => f.publicId === publicId);
  return form ? { ...form } : null;
};

export const createFormAPI = async (data: CreateFormData): Promise<Form> => {
  await delay(500);
  const newForm: Form = {
    id: Date.now().toString(),
    publicId: `form-${Date.now()}`,
    ...data,
    status: "draft",
    responseCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MOCK_FORMS.push(newForm);
  return newForm;
};

export const updateFormAPI = async (id: string, data: Partial<Form>): Promise<Form | null> => {
  await delay(300);
  const index = MOCK_FORMS.findIndex((f) => f.id === id);
  if (index === -1) return null;
  
  MOCK_FORMS[index] = {
    ...MOCK_FORMS[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return { ...MOCK_FORMS[index] };
};

export const deleteFormAPI = async (id: string): Promise<boolean> => {
  await delay(200);
  const index = MOCK_FORMS.findIndex((f) => f.id === id);
  if (index === -1) return false;
  MOCK_FORMS.splice(index, 1);
  return true;
};

export const getResponsesAPI = async (formId: string): Promise<FormResponse[]> => {
  await delay(400);
  return [
    {
      id: "r1",
      formId,
      conversationId: "c1",
      data: {
        name: "John Doe",
        email: "john@example.com",
        satisfaction: "Very Satisfied",
        feedback: "Great service!",
      },
      submittedAt: "2024-01-18T10:30:00Z",
      duration: 120,
    },
    {
      id: "r2",
      formId,
      conversationId: "c2",
      data: {
        name: "Jane Smith",
        email: "jane@example.com",
        satisfaction: "Satisfied",
        feedback: "Good experience overall",
      },
      submittedAt: "2024-01-17T14:20:00Z",
      duration: 95,
    },
  ];
};

const AI_RESPONSES: Record<string, string[]> = {
  greeting: [
    "Great! Let's get started.",
    "Perfect! I'll ask you a few quick questions.",
    "Wonderful! This will only take a moment.",
  ],
  clarification: [
    "Could you elaborate a bit more on that?",
    "I want to make sure I understand correctly. Can you provide a bit more detail?",
    "Thanks! Just to clarify, could you expand on that?",
  ],
  acknowledgment: [
    "Got it, thanks!",
    "Perfect, thank you!",
    "Great, thanks for sharing that!",
    "Understood, appreciate it!",
  ],
  completion: [
    "That's all! Thank you so much for your time.",
    "We're all done! Thanks for taking the time to complete this.",
    "Perfect! That's everything we needed. Thank you!",
  ],
};

const getRandomResponse = (type: keyof typeof AI_RESPONSES): string => {
  const responses = AI_RESPONSES[type];
  return responses[Math.floor(Math.random() * responses.length)];
};

let conversationState: {
  currentFieldIndex: number;
  responses: Record<string, any>;
  form: Form | null;
} = {
  currentFieldIndex: 0,
  responses: {},
  form: null,
};

export const startConversationAPI = async (publicId: string): Promise<Conversation> => {
  await delay(300);
  const form = MOCK_FORMS.find((f) => f.publicId === publicId);
  
  if (!form) {
    throw new Error("Form not found");
  }
  
  conversationState = {
    currentFieldIndex: 0,
    responses: {},
    form,
  };
  
  const conversation: Conversation = {
    id: `conv-${Date.now()}`,
    formId: form.id,
    messages: [
      {
        id: `msg-${Date.now()}`,
        role: "ai",
        content: form.aiBehavior.greeting || "Hello! I have a few questions for you.",
        timestamp: new Date().toISOString(),
      },
    ],
    currentFieldIndex: 0,
    isComplete: false,
    responses: {},
    startedAt: new Date().toISOString(),
  };
  
  return conversation;
};

export const sendChatMessageAPI = async (
  conversationId: string,
  message: string
): Promise<Message> => {
  const typingDelay = 2000 + Math.random() * 2000;
  await delay(typingDelay);
  
  const { form, currentFieldIndex, responses } = conversationState;
  
  if (!form) {
    throw new Error("Conversation not initialized");
  }
  
  const currentField = form.schema.fields[currentFieldIndex];
  
  if (currentField) {
    responses[currentField.name] = message;
  }
  
  conversationState.currentFieldIndex += 1;
  const nextFieldIndex = conversationState.currentFieldIndex;
  const nextField = form.schema.fields[nextFieldIndex];
  
  let aiResponse: string;
  
  if (!nextField) {
    aiResponse = form.aiBehavior.thanksMessage || getRandomResponse("completion");
  } else {
    const acknowledgment = Math.random() > 0.3 ? getRandomResponse("acknowledgment") + " " : "";
    aiResponse = acknowledgment + nextField.label;
  }
  
  return {
    id: `msg-${Date.now()}`,
    role: "ai",
    content: aiResponse,
    timestamp: new Date().toISOString(),
    fieldId: nextField?.id,
  };
};

export const loginAPI = async (email: string, password: string) => {
  await delay(800);
  
  if (email && password) {
    return {
      user: {
        id: "user-1",
        email,
        name: email.split("@")[0],
      },
      token: "mock-jwt-token",
    };
  }
  
  throw new Error("Invalid credentials");
};
