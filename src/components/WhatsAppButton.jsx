import React from 'react';

// Número de teléfono de Sofía (código país +54, sin guiones ni espacios)
const phone = '5493415155250'; // +54 9 3415 15-5250

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-accent text-white rounded-full p-4 shadow-lg hover:bg-accent-hover transition-colors"
      title="Contactar por WhatsApp"
    >
      <span className="material-symbols-outlined text-2xl">whatsapp</span>
    </a>
  );
}
