import React from 'react';

const cases = [
  { img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop", title: "Caso 1", desc: "Armario lleno, nada combinable. Después: sistema de 15 prendas clave." },
  { img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop", title: "Caso 2", desc: "Transición laboral: de oficina casual a gerente con autoridad visual." },
  { img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop", title: "Caso 3", desc: "Emprendedora que necesitaba proyectar solidez. Resultado: imagen cohesionada." },
  { img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop", title: "Caso 4", desc: "Profesional +50 que quería modernizar su estilo sin perder elegancia." }
];

export default function Portfolio() {
  return (
    <section className="py-24 bg-white" id="portfolio">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Casos Reales</span>
          <h2 className="text-4xl font-display font-medium text-primary mt-3">Transformaciones que hablan solas</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cases.map((item, i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl shadow-md cursor-pointer">
              <img src={item.img} alt={item.title} className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-8 text-center">
                <p className="text-white text-sm font-medium leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
