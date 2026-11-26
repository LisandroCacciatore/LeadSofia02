import React from 'react';

const services = [
  {
    title: "Análisis de Colorimetría",
    desc: "Descubrí tu paleta de colores ideal. Analizamos tu temperatura, valor, intensidad y contraste para encontrar los tonos que potencian tu presencia natural.",
    img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Personal Shopping",
    desc: "Compras inteligentes sin tiempo perdido. Te acompaño a elegir las prendas que realmente necesitás, combinables y estratégicas para tu día a día profesional.",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Armado de Looks",
    desc: "Fotos reales de combinaciones probadas en tu cuerpo. Un sistema de outfits que te saca de la duda cada mañana y te da seguridad ante espejo.",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Services() {
  return (
    <section className="py-24 bg-white" id="servicios">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Servicios</span>
          <h2 className="text-4xl font-display font-medium text-primary mt-3">Qué puedo hacer por vos</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((srv, i) => (
            <div key={i} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img src={srv.img} alt={srv.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-display font-bold shadow-md">
                  {srv.title}
                </div>
              </div>
              <div className="p-6 pt-0 -mt-5 relative z-10 flex flex-col items-center text-center flex-1">
                <p className="text-sm text-slate-600 leading-relaxed mt-6">{srv.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
