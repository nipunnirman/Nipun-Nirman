import React from 'react';
import { MessageCircle } from 'lucide-react';

export const ChatButton = ({ onClick }) => (
  <button
    onClick={onClick}
    aria-label="Ask about my work"
    className="fixed bottom-6 right-6 w-14 h-14 bg-brand rounded-full flex items-center justify-center shadow-lg shadow-brand/30 hover:scale-110 transition-transform z-40"
  >
    <MessageCircle size={24} className="text-white" />
  </button>
);
