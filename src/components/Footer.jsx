import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-8">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm">© 2024 Sofía – Asesora de Imagen. Todos los derechos reservados.</p>
        <div className="mt-4 space-x-4">
          <a href="https://www.instagram.com/sofiastrafile/" target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
