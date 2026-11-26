import React from 'react';
import { Link } from 'react-router-dom'; // if using routing, else remove

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200/50 py-4 fixed w-full z-10 top-0 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="text-2xl font-display text-primary">Sofía</div>
        <div className="space-x-6">
          <a href="#hero" className="text-slate-600 hover:text-primary transition-colors">Inicio</a>
          <a href="#sobre-mi" className="text-slate-600 hover:text-primary transition-colors">Sobre mí</a>
          <a href="#servicios" className="text-slate-600 hover:text-primary transition-colors">Servicios</a>
          <a href="#contacto" className="text-slate-600 hover:text-primary transition-colors">Contacto</a>
        </div>
      </div>
    </nav>
  );
}
