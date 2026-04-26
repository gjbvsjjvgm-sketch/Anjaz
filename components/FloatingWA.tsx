import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWA() {
  return (
    <a
      href="https://wa.me/0533347976"
      className="fixed bottom-6 left-6 bg-green-500 text-white p-4 rounded-full shadow-lg z-50 animate-pulse hover:bg-green-600"
    >
      <MessageCircle size={32} />
    </a>
  );
}
