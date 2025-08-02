import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      text: "Comecei a usar e já estou lucrando mais que no outro app.",
      author: "Carlos Silva",
      role: "Motorista",
      rating: 5
    },
    {
      text: "Consegui corridas em bairros que antes ninguém aceitava.",
      author: "Maria Santos",
      role: "Motogirl",
      rating: 5
    },
    {
      text: "O Sysbank é rápido, sem enrolação.",
      author: "João Oliveira",
      role: "Motorista",
      rating: 5
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-800/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-[#33aefe] to-[#00e2f6] bg-clip-text text-transparent">
              Quem usa,
            </span>
            <br />
            <span className="text-white">recomenda.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-[#33aefe]/50 transition-all duration-300"
            >
              <div className="mb-6">
                <Quote className="text-[#00e2f6] mb-4" size={32} />
                <p className="text-lg text-gray-300 italic">
                  "{testimonial.text}"
                </p>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-gray-400">
                    {testimonial.role}
                  </div>
                </div>
                
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-[#00e2f6] fill-current" size={16} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;