import React from 'react';

const reviews = [
  { name: "Lucas M.", role: "Director de Marketing", text: "No solo cambié mi ropa: cambié cómo me presento al mundo. Conseguí la promoción tres meses después, porque empecé a proyectar la autoridad que siempre tuve.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" },
  { name: "Mariana V.", role: "Gerente Comercial", text: "No solo ahorré plata al dejar de comprar 'por si acaso'. La seguridad con la que entro a las reuniones ahora cambió mis resultados como gerente.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" },
  { name: "Carolina R.", role: "Emprendedora", text: "Tenía el armario lleno y siempre me ponía lo mismo. Sofía me enseñó que el problema no era la ropa, sino que no tenía un sistema. En tres horas lo resolvimos.", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop" }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-background-light">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-center text-[11px] uppercase tracking-[0.3em] text-accent font-bold mb-14">Lo que dicen quienes ya dieron el paso</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex text-accent space-x-1 mb-5">
                {[...Array(5)].map((_, idx) => (
                  <span key={idx} className="material-symbols-outlined text-[16px]">star</span>
                ))}
              </div>
              <p className="text-slate-600 font-light leading-relaxed text-sm mb-6">
                "{rev.text}"
              </p>
              <div className="flex items-center gap-4">
                <img src={rev.img} alt={rev.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-primary">— {rev.name}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
