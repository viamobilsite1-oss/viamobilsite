import React from 'react';
import { CreditCard, Zap, HeadphonesIcon, ArrowRight } from 'lucide-react';

const DriverBenefits = () => {
  const benefits = [
    {
      icon: CreditCard,
      title: 'Maquininha com taxas competitivas',
      description: 'Aceite todos os cartões com as menores taxas do mercado'
    },
    {
      icon: Zap,
      title: 'Pagamentos rápidos',
      description: 'Você recebe seus lucros com facilidade e agilidade'
    },
    {
      icon: HeadphonesIcon,
      title: 'Atendimento humanizado',
      description: 'Suporte real, quando você precisar, sem robôs'
    }
  ];

  return (
    <section id="motoristas" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-[#33aefe] to-[#00e2f6] bg-clip-text text-transparent">
                Ganhe mais,
              </span>
              <br />
              <span className="text-white">pague menos.</span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-8">
              Com a Viamobil, os motoristas têm autonomia, taxas menores e recebimentos mais rápidos.
            </p>

            <div className="space-y-6 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-[#33aefe] to-[#00e2f6] rounded-lg p-3 flex-shrink-0">
                    <benefit.icon className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-300">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="group bg-gradient-to-r from-[#33aefe] to-[#00e2f6] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-[#00e2f6]/30 transition-all duration-300 flex items-center">
              Quero ser motorista
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </div>

          {/* Right content - Images */}
          <div className="relative">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#33aefe]/20 to-[#00e2f6]/20 rounded-3xl blur-3xl"></div>
                <img 
                  src="https://i.ibb.co/gM3j2GQn/imagem-motoboy-correta.png" 
                  alt="Motoboy" 
                  className="relative w-full max-w-lg mx-auto rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DriverBenefits;