# FormAI - Conversational Forms

A production-grade conversational form web app built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Zustand.

## Features

- **Dark-first UI** with a premium, minimal aesthetic
- **Conversational Forms** that feel like natural chat interactions
- **Form Builder** with a step-by-step creation flow
- **Real-time Chat Interface** with typing indicators and smooth animations
- **State Management** with Zustand
- **Mock API Layer** ready for backend integration
- **Fully Responsive** and accessible design
- **TypeScript** for type safety

## Tech Stack

- **Next.js 15** with App Router
- **React 18**
- **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Zustand** for state management

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                      # Next.js App Router pages
│   ├── dashboard/           # Dashboard page
│   ├── forms/               # Forms management
│   │   ├── [id]/           # Form detail/edit page
│   │   ├── create/         # Form creation flow
│   │   └── page.tsx        # Forms list
│   ├── f/[publicId]/       # Public conversational form (MAIN FEATURE)
│   ├── login/              # Authentication
│   └── layout.tsx          # Root layout
├── components/
│   ├── chat/               # Chat components (Message, MessageList, ChatInput, TypingIndicator)
│   ├── forms/              # Form components (FormCard, etc.)
│   ├── layout/             # Layout components (Header, MainLayout)
│   └── ui/                 # Reusable UI components (Button, Input, Textarea, Badge)
├── store/                  # Zustand stores
│   ├── authStore.ts        # Authentication state
│   ├── chatStore.ts        # Chat/conversation state
│   └── formStore.ts        # Forms management state
├── services/
│   └── mockApi.ts          # Mock API layer (replace with real backend)
├── types/
│   └── index.ts            # TypeScript type definitions
└── hooks/                  # Custom React hooks
    ├── useChat.ts
    └── useForms.ts
```

## Key Pages

### `/login` - Authentication
Simple login page with mock authentication (any email/password works).

### `/dashboard` - Overview
Dashboard showing form statistics and quick actions.

### `/forms` - Forms List
Card-based list of all forms with status, responses, and actions.

### `/forms/create` - Form Builder
Step-by-step form creation flow:
1. Basic information (name, description)
2. Schema editor (JSON format)
3. AI behavior configuration (tone, greeting, etc.)
4. Review and test

### `/forms/[id]` - Form Details
View and edit form details, publish/unpublish forms, access public link.

### `/forms/[id]/responses` - Response Analytics
View all responses collected for a form.

### `/f/[publicId]` - Public Conversational Form (★ MOST IMPORTANT)
The main feature - a beautiful, accessible chat interface where users interact with forms conversationally.

## Design System

### Colors
- **Background**: `#0b0b0c`
- **Surface**: `#111113`
- **Primary Text**: `#ffffff`
- **Secondary Text**: `#b3b3b3`
- **Accent**: `#4f46e5` (Indigo)
- **Border**: `rgba(255, 255, 255, 0.1)`

### Typography
- **Font**: Inter
- Text-first UI with clear hierarchy
- Consistent spacing and sizing

### Animations
- Smooth message fade + slide (300ms ease-out)
- Typing indicator with subtle pulse
- All transitions feel natural and fast
- No motion sickness inducing effects

## Mock API

All API calls are mocked in `services/mockApi.ts`. To integrate with a real backend:

1. Replace mock functions with real API calls
2. Update the endpoints in each service function
3. Add proper error handling and loading states
4. Update authentication to use real tokens

### Mock API Functions

- `loginAPI(email, password)` - User authentication
- `getFormsListAPI()` - Fetch all forms
- `getFormByIdAPI(id)` - Fetch single form
- `getFormByPublicIdAPI(publicId)` - Fetch form by public ID
- `createFormAPI(data)` - Create new form
- `updateFormAPI(id, data)` - Update form
- `deleteFormAPI(id)` - Delete form
- `getResponsesAPI(formId)` - Fetch form responses
- `startConversationAPI(publicId)` - Initialize chat conversation
- `sendChatMessageAPI(conversationId, message)` - Send chat message

## Accessibility

- Keyboard navigation (Tab, Enter, Shift+Enter)
- Visible focus states with accent color
- WCAG AA contrast compliance
- ARIA labels where needed
- Mobile-first responsive design

## Development Notes

### Authentication
Currently using mock authentication with local storage persistence via Zustand. Any email/password combination will work for demo purposes.

### Form Schema
Forms use a flexible JSON schema format. Example:

```json
{
  "fields": [
    {
      "id": "name",
      "name": "name",
      "type": "text",
      "label": "What's your name?",
      "required": true
    },
    {
      "id": "email",
      "name": "email",
      "type": "email",
      "label": "What's your email?",
      "required": true
    }
  ]
}
```

### Conversation Flow
The chat experience uses a state machine that:
1. Greets the user with a custom greeting
2. Asks one question at a time
3. Validates and acknowledges responses
4. Shows typing indicators during AI responses
5. Completes with a thank you message

## License

MIT
