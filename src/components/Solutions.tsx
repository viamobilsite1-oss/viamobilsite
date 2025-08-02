import React from 'react';
import { Bike, Users, Truck, Car } from 'lucide-react';

const Solutions = () => {
  const services = [
    {
      icon: Bike,
      title: 'Motoboy',
      description: 'Entregas ágeis e locais.',
      color: 'from-[#33aefe] to-[#00e2f6]'
    },
    {
      icon: Users,
      title: 'Passageiro',
      description: 'Corridas acessíveis e seguras.',
      color: 'from-[#00e2f6] to-[#003191]'
    },
    {
      icon: Truck,
      title: 'Guincho',
      description: 'Socorro rápido 24h, com rastreamento.',
      color: 'from-[#003191] to-[#33aefe]'
    },
    {
      icon: Car,
      title: 'Motorista',
      description: 'Liberdade para rodar onde quiser, com mais ganhos.',
      color: 'from-[#33aefe] to-[#00e2f6]'
    }
  ];

  return (
    <section id="solucoes" className="py-16 lg:py-24 relative overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="https://res.cloudinary.com/dis2easfx/video/upload/v1754157496/v%C3%ADdeo_para_background_zgbjji.mp4" type="video/mp4" />
      </video>
      
      {/* Dark overlay for better text readability */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/60"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Serviços sob medida para o seu bairro.
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Conectamos pessoas e soluções de mobilidade onde os grandes aplicativos não chegam.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:scale-105 transition-all duration-300 border border-white/20 hover:border-[#33aefe]/50 hover:bg-white/20"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="text-white" size={28} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-200 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;