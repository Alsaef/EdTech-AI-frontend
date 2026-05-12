# EdTech AI Frontend

A React + Tailwind CSS frontend for the EdTech AI learning platform.

## Features

- **Authentication**: Login/Register with JWT token storage and persistent sessions
- **Dashboard**: Visual overview with charts showing learning progress
- **Materials Management**: List, view, and edit learning materials
- **AI Chat Assistant**: Interactive chat interface powered by backend AI
- **Responsive Design**: Professional UI with Tailwind CSS
- **Protected Routes**: Client-side route protection with token verification
- **Global Notifications**: Toast notifications for user feedback
- **Skeleton Loaders**: Loading states for better UX

## Tech Stack

- React 18
- Vite
- React Router v6
- Axios with JWT interceptor
- Tailwind CSS
- React Query for data fetching
- Chart.js for analytics visualization
- React Toastify for notifications

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:3000` and proxy API requests to `http://localhost:5000/api`.

### Build

```bash
npm run build
```

### Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   └── axiosClient.js          # Axios instance with JWT interceptor
│   ├── components/
│   │   ├── MessageInput.jsx        # Chat message input
│   │   ├── MessageList.jsx         # Chat message display
│   │   ├── ProtectedRoute.jsx      # Route protection wrapper
│   │   ├── Sidebar.jsx             # Navigation sidebar
│   │   ├── SkeletonLoader.jsx      # Loading skeleton
│   │   └── Topbar.jsx              # Top navigation bar
│   ├── context/
│   │   └── AuthProvider.jsx        # Auth context and provider
│   ├── hooks/
│   │   ├── useAuth.js              # Auth context hook
│   │   └── useChat.js              # Chat functionality hook
│   ├── layouts/
│   │   └── MainLayout.jsx          # Main layout with sidebar & topbar
│   ├── pages/
│   │   ├── Chat.jsx                # Chat page
│   │   ├── Dashboard.jsx           # Dashboard with stats & charts
│   │   ├── Login.jsx               # Login page
│   │   ├── MaterialDetail.jsx      # Material detail/edit page
│   │   ├── MaterialsList.jsx       # Materials list page
│   │   └── Register.jsx            # Registration page
│   ├── utils/
│   │   └── eventsourceClient.js    # EventSource streaming (optional)
│   ├── App.jsx                     # Main app with routing
│   ├── index.css                   # Tailwind styles
│   └── main.jsx                    # React entry point
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## API Integration

All API requests go through `axiosClient` which:

1. Sets the base URL to `http://localhost:5000/api`
2. Automatically attaches JWT token from localStorage as `Authorization: Bearer <token>`
3. Redirects to `/login` on 401 Unauthorized responses

### Example API Usage

```javascript
import axiosClient from '../api/axiosClient'

// GET request
const materials = await axiosClient.get('/materials')

// POST request
const response = await axiosClient.post('/ai/generate', {
  prompt: 'Explain quantum computing',
  conversationHistory: []
})

// PUT request
await axiosClient.put(`/materials/${id}`, { title: 'New Title' })
```

## Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Token stored in localStorage
4. Axios interceptor adds token to all requests
5. On 401 response, token cleared and user redirected to login

## Chat Functionality

The `useChat` hook manages:

- Conversation history
- Loading state during API calls
- Error handling
- Message sending with automatic history tracking

```javascript
const { conversationHistory, loading, error, sendMessage, clearHistory } = useChat()

await sendMessage('Your question here')
```

## Styling

Uses Tailwind CSS with custom color palette:

- **Primary**: `#1e40af` (deep blue)
- **Secondary**: `#64748b` (slate gray)
- **Accent**: `#06b6d4` (cyan)
- **Font**: Inter

Responsive design with mobile-first approach.

## Optional: EventSource Streaming

When backend adds SSE support for streaming AI responses, use:

```javascript
import { subscribeToStream } from '../utils/eventsourceClient'

const connection = subscribeToStream(
  '/api/ai/stream',
  token,
  (data) => console.log(data),
  (error) => console.error(error),
  () => console.log('Complete')
)

connection.close()
```

## Environment Variables

Set in `.env.local` (optional):

```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Linting & Formatting

```bash
npm run lint
npm run format
```

## Notes

- Ensure backend is running on `http://localhost:5000` before starting frontend
- JWT token persists across page reloads via localStorage
- Protected routes require valid token; users without token redirected to login
- All API requests automatically include authorization header
