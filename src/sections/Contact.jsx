import React from 'react';

export default function Contact() {
  return (
    <section className="py-24 bg-background-light" id="reserva">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Lado Oscuro (Info) */}
            <div className="p-10 md:p-14 bg-primary text-white flex flex-col justify-center">
              <h2 className="text-sm font-bold text-accent uppercase tracking-[0.2em] mb-4">Agenda limitada</h2>
              <h3 className="text-4xl font-display font-medium mb-6 leading-tight">Reservá tu lugar este mes.</h3>
              <p className="text-white/80 font-light mb-8 text-sm leading-relaxed">
                Trabajo con un número limitado de clientes por mes para garantizar atención personalizada. Completá el formulario y te escribo en menos de 24 horas para coordinar.
              </p>
              <div className="flex flex-col space-y-4 text-sm font-light text-white/90">
                <div className="flex items-center gap-3"><span className="material-symbols-outlined text-accent">pin_drop</span> Palermo, Buenos Aires</div>
                <div className="flex items-center gap-3"><span className="material-symbols-outlined text-accent">language</span> Sesiones 100% online</div>
                <div className="flex items-center gap-3"><span className="material-symbols-outlined text-accent">schedule</span> Respuesta en 24 hs</div>
              </div>
            </div>
            {/* Lado Claro (Formulario) */}
            <div className="p-10 md:p-14">
              <form className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Nombre Completo</label>
                  <input type="text" placeholder="Tu nombre" className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-accent focus:ring-accent" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Email</label>
                  <input type="email" placeholder="tu@email.com" className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-accent focus:ring-accent" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Servicio de interés</label>
                  <select className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-accent focus:ring-accent appearance-none cursor-pointer">
                    <option>Plan Renovación (Más elegido)</option>
                    <option>Plan Arranque</option>
                    <option>Plan Transformación VIP</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-accent text-white font-bold text-xs uppercase tracking-widest py-4 rounded-full hover:bg-accent-hover transition-colors shadow-lg mt-2">
                  Reservar mi sesión
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
