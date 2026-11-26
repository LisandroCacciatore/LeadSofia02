import React from 'react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-background-light/90 backdrop-blur-md border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="/" className="text-2xl font-display font-medium text-primary tracking-tight">
          Sofia<span className="text-accent italic">.</span>
        </a>
        <div className="hidden md:flex items-center space-x-8 text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">
          <a href="#sobre-mi" className="hover:text-accent transition-colors">Sobre mí</a>
          <a href="#servicios" className="hover:text-accent transition-colors">Servicios</a>
          <a href="#paquetes" className="hover:text-accent transition-colors">Planes</a>
          <a href="#portfolio" className="hover:text-accent transition-colors">Casos</a>
          <a href="#reserva" className="bg-primary text-white px-6 py-3 rounded-lg text-xs font-bold tracking-widest uppercase hover:opacity-90 transition shadow-lg">
            Reservar lugar
          </a>
        </div>
        {/* Mobile menu button */}
        <button className="md:hidden text-primary">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}