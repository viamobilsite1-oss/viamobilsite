import React from 'react';
import { CheckCircle, Car } from 'lucide-react';

const VehicleAcceptance = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-800/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content - Car image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#33aefe]/20 to-[#00e2f6]/20 rounded-3xl blur-3xl"></div>
              <img 
                src="https://i.ibb.co/20QMJs0F/onix-correto-converter.png" 
                alt="Chevrolet Onix" 
                className="relative w-full max-w-lg mx-auto"
              />
            </div>
          </div>

          {/* Right content - Text */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <div className="bg-gradient-to-br from-[#33aefe] to-[#00e2f6] rounded-2xl p-4 w-fit mx-auto lg:mx-0 mb-8">
              <Car className="text-white" size={48} />
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-[#33aefe] to-[#00e2f6] bg-clip-text text-transparent">
                Aceitamos Veículos
              </span>
              <br />
              <span className="text-white">até 15 anos em bom estado</span>
            </h2>
            
            <div className="flex items-center justify-center lg:justify-start space-x-4 mb-8">
              <CheckCircle className="text-[#00e2f6] flex-shrink-0" size={32} />
              <p className="text-xl text-gray-300">
                Seu carro pode ser seu meio de renda, independente do ano
              </p>
            </div>

            <div className="bg-gray-900/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-[#33aefe]/50 transition-all duration-300 max-w-md mx-auto lg:mx-0">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="text-[#00e2f6] flex-shrink-0" size={20} />
                <span className="text-white font-semibold">Documentação em dia</span>
              </div>
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="text-[#00e2f6] flex-shrink-0" size={20} />
                <span className="text-white font-semibold">Veículo em bom estado</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-[#00e2f6] flex-shrink-0" size={20} />
                <span className="text-white font-semibold">Até 15 anos de fabricação</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VehicleAcceptance;