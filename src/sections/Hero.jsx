import React from 'react';

export default function Hero() {
  return (
    <header className="relative bg-background-light overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32 border-b border-slate-200/50" id="hero">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Texto */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 text-accent px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.16em]">
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              Asesora certificada
            </div>
            <h1 className="text-5xl lg:text-[4.5rem] font-display font-medium leading-[1.08] text-primary">
              Tu ropa habla<br/>antes<br/><span className="italic text-accent">que vos.</span>
            </h1>
            <p className="text-lg text-slate-600 font-light max-w-md leading-relaxed">
              Construimos tu sistema de imagen profesional: outfits que proyectan autoridad, compras inteligentes y 30 minutos recuperados cada mañana.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#reserva" className="bg-primary text-white px-8 py-4 rounded-full text-sm uppercase tracking-wider font-bold hover:bg-primary/90 transition-all shadow-xl text-center">
                Reservar tu asesoría
              </a>
            </div>
          </div>

          {/* Imagen + Badge Flotante */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square max-w-lg mx-auto bg-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
                alt="Sofía Asesora" 
                className="w-full h-full object-cover object-top"
              />
            </div>
            
            <div className="absolute -bottom-6 left-4 sm:left-10 bg-white rounded-2xl shadow-xl border border-slate-100 px-5 py-4 flex items-center gap-4 max-w-xs">
              <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                <span className="material-symbols-outlined text-2xl">verified</span>
              </div>
              <div>
                <p className="text-sm font-display font-bold text-primary leading-tight">+100 profesionales</p>
                <p className="text-xs text-slate-500">transformadas en Buenos Aires</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
