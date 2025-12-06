import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { ChatProvider } from './Chat/ChatContext.jsx'; // <-- import chat context

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChatProvider >
      <App />
    </ChatProvider>
  </StrictMode>,
);
