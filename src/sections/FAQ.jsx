import React from 'react';

const faqs = [
    { q: "¿La asesoría es para cualquier cuerpo?", a: "Por supuesto. La moda impone tendencias; la asesoría de imagen crea un sistema adaptado a tu cuerpo real. Potenciamos tu perfil natural sin forzarte a entrar en moldes genéricos." },
    { q: "¿Hacen personal shopping de forma online?", a: "Sí. Trabajamos con moodboards y links directos a tiendas de tu país, con recomendaciones específicas de tallas y combinaciones. El resultado es el mismo que en una sesión presencial." },
    { q: "¿Necesito tirar toda mi ropa?", a: "No. Depuramos lo que ya no funciona, pero reutilizamos y rescatamos muchas prendas con combinaciones nuevas que quizás nunca imaginaste." },
    { q: "¿Cuánto tiempo tarda en verse el cambio?", a: "Desde el día siguiente a la primera sesión — salís con looks ya armados. El impacto acumulado lo notás en las primeras dos semanas." }
];

export default function FAQ() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-3xl mx-auto px-6">
                <h3 className="text-2xl font-bold uppercase tracking-widest text-slate-400 text-center mb-12">Dudas frecuentes</h3>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <details key={i} className="group bg-background-light rounded-xl p-6 cursor-pointer border border-transparent open:border-slate-200 transition-colors">
                            <summary className="font-display text-lg md:text-xl list-none flex justify-between items-center text-primary font-medium">
                                {faq.q}
                                <span className="material-symbols-outlined text-accent group-open:rotate-45 transition-transform duration-300">add</span>
                            </summary>
                            <p className="mt-4 text-slate-600 font-light leading-relaxed text-sm">
                                {faq.a}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}