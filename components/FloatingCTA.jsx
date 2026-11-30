'use client';

import { MessageCircle } from 'lucide-react';

// Floating WhatsApp-style contact button.
export default function FloatingCTA() {
  return (
    <a
      href="https://wa.me/201000000000"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 end-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-parrot-green text-white shadow-glow transition-transform duration-300 hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-parrot-green/40" />
    </a>
  );
}
