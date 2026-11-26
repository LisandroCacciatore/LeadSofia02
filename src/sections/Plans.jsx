import React from 'react';

export default function Plans() {
  return (
    <section className="py-24 bg-background-light" id="paquetes">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Inversión</span>
          <h2 className="text-4xl font-display font-medium text-primary mt-3">Programas a medida</h2>
        </div>
        <p className="text-center text-sm text-slate-500 italic font-light mb-16">¿Cuánto te costó la última prenda que nunca usaste? Una sesión vale menos que eso.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {/* Plan 1 */}
          <div className="p-10 rounded-3xl bg-white shadow-lg flex flex-col justify-between h-full">
            <div>
              <h4 className="text-2xl font-display text-primary mb-1">Arranque</h4>
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-8">Para quienes dan el primer paso</p>
              <ul className="space-y-5 mb-10 text-sm font-light text-slate-600">
                <li className="flex items-start gap-3"><span className="block w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"></span>1 sesión diagnóstico (90 min)</li>
                <li className="flex items-start gap-3"><span className="block w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"></span>3 looks base con recomendaciones</li>
                <li className="flex items-start gap-3"><span className="block w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"></span>Guía PDF "5 reglas que cambian todo"</li>
              </ul>
            </div>
            <a href="#reserva" className="block w-full text-center py-3 border-2 border-primary text-primary rounded-full text-sm font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">
              Agendar diagnóstico
            </a>
          </div>

          {/* Plan 2 (Destacado) */}
          <div className="relative p-10 rounded-3xl bg-white shadow-2xl py-12 lg:scale-105 z-10 border-2 border-accent flex flex-col justify-between h-full">
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-accent text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm">
              Más elegido
            </div>
            <div>
              <h4 className="text-3xl font-display font-medium text-primary mb-1">Renovación</h4>
              <p className="text-xs uppercase tracking-wider text-accent font-semibold mb-8">La experiencia completa</p>
              <ul className="space-y-5 mb-12 text-sm font-light text-slate-700">
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-accent text-base mt-[-2px] shrink-0">done</span>1 sesión + personal shopping (3 hs)</li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-accent text-base mt-[-2px] shrink-0">done</span>10 looks armados en fotos reales</li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-accent text-base mt-[-2px] shrink-0">done</span>Lista de tiendas seleccionadas</li>
                <li className="flex items-start gap-3"><span className="material-symbols-outlined text-accent text-base mt-[-2px] shrink-0">done</span>Seguimiento por email 14 días</li>
              </ul>
            </div>
            <a href="#reserva" className="block w-full text-center py-4 bg-primary text-white rounded-full text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition shadow-lg">
              Reservar Plan Renovación
            </a>
          </div>

          {/* Plan 3 */}
          <div className="p-10 rounded-3xl bg-white shadow-lg flex flex-col justify-between h-full">
            <div>
              <h4 className="text-2xl font-display text-primary mb-1">Transformación</h4>
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-8">Experiencia VIP integral</p>
              <ul className="space-y-5 mb-10 text-sm font-light text-slate-600">
                <li className="flex items-start gap-3"><span className="block w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"></span>Setup + 2 sesiones completas</li>
                <li className="flex items-start gap-3"><span className="block w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"></span>Shopping + Cápsula de 30 prendas</li>
                <li className="flex items-start gap-3"><span className="block w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"></span>Acceso Priority + Video Coaching</li>
              </ul>
            </div>
            <a href="#reserva" className="block w-full text-center py-3 border-2 border-primary text-primary rounded-full text-sm font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">
              Consultar disponibilidad
            </a>
          </div>
        </div>
        <p className="text-center text-xs text-slate-400 font-light mt-12 max-w-sm mx-auto">Disponible en hasta 3 cuotas. Política de reembolso total o parcial.</p>
      </div>
    </section>
  );
}
