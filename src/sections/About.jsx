import React from 'react';
import SectionTitle from '../components/SectionTitle.jsx';

export default function About() {
  return (
    <section className="py-24 bg-background-paper" id="sobre-mi">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle subtitle="Sobre mí" title="Soy Sofía, tu asesora de imagen" />
        <div className="mt-12 grid md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center md:justify-end">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&auto=format&fit=crop"
              alt="Sofía"
              className="rounded-2xl shadow-lg max-w-sm"
            />
          </div>
          <div className="text-lg text-slate-700 leading-relaxed">
            <p className="mb-4">Con años de experiencia en estilismo y consultoría de imagen, ayudo a profesionales a proyectar la mejor versión de sí mismos.</p>
            <p className="mb-4">Mi enfoque combina análisis de color, arquitectura de armario y acompañamiento personal para que cada outfit cuente una historia de autoridad y confianza.</p>
            <p>Trabajamos juntos para maximizar tu tiempo, tu imagen y tu impacto.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
