import React from 'react';
import { Banknote, CreditCard, Zap, FileCheck, ArrowRight } from 'lucide-react';

const Sysbank = () => {
  const features = [
    {
      icon: Banknote,
      title: 'Pix ilimitado e sem taxas',
      description: 'Transfira e receba sem limites'
    },
    {
      icon: CreditCard,
      title: 'Cartão com cashback',
      description: 'Ganhe de volta a cada compra'
    },
    {
      icon: Zap,
      title: 'Antecipação de recebíveis',
      description: 'Direto da maquininha, quando precisar'
    },
    {
      icon: FileCheck,
      title: 'Sem burocracia',
      description: 'Conta digital 100% online'
    }
  ];

  return (
    <section id="sysbank" className="py-16 lg:py-24 bg-gradient-to-br from-[#003191]/10 via-gray-900 to-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-8">
            <img 
              src="https://i.ibb.co/Kz5mVfW8/logo-sys-bank.png" 
              alt="Sysbank Logo" 
              className="h-28 w-auto"
            />
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-[#33aefe] to-[#00e2f6] bg-clip-text text-transparent">
              Sysbank:
            </span>
            <br />
            <span className="text-white">Seu banco digital da mobilidade.</span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            Criado para motoristas Viamobil, o Sysbank oferece praticidade e liberdade financeira:
          </p>
          
          <div className="bg-gray-900/40 backdrop-blur-sm rounded-xl p-4 border border-gray-700 max-w-md mx-auto mb-12">
            <p className="text-sm text-gray-300 italic">
              A Viamobil é um produto do Sysbank Digital.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
          {/* Left content - Features */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group flex items-start space-x-4 bg-gray-900/40 backdrop-blur-sm rounded-xl p-6 hover:bg-gray-800/50 transition-all duration-300 border border-gray-700 hover:border-[#00e2f6]/50"
              >
                <div className="bg-gradient-to-br from-[#33aefe] to-[#00e2f6] rounded-xl p-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="text-white" size={24} />
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right content - Card machine showcase */}
          <div className="flex justify-center lg:justify-end">
            <div className="text-center max-w-sm">
              <div className="mb-6">
                <img 
                  src="https://i.ibb.co/mFDCVqYg/alterar-maquininha-cart-o.png" 
                  alt="Maquininha de cartão Sysbank" 
                  className="w-64 h-auto mx-auto"
                />
              </div>
              
              <div className="bg-gray-900/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold text-white mb-2">
                  Maquininha Sysbank
                </h3>
                <p className="text-[#00e2f6] font-bold text-2xl mb-2">
                  Taxas a partir de 1.99%
                </p>
                <p className="text-gray-300 text-sm">
                  Receba na hora, sem complicação
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button className="group bg-gradient-to-r from-[#00e2f6] to-[#33aefe] text-white px-10 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-[#00e2f6]/30 transition-all duration-300 flex items-center mx-auto">
            Abrir minha conta
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Sysbank;