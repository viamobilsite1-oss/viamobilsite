import React from 'react';
import { ArrowRight, Download, Car } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-28 pb-16 lg:pt-32 lg:pb-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#003191]/20 via-gray-900 to-gray-900"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-[#33aefe] to-[#00e2f6] bg-clip-text text-transparent">
                Mobilidade Inteligente
              </span>
              <br />
              <span className="text-white">
                Onde os Grandes Não Chegam.
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              A Viamobil conecta bairros e pessoas com segurança, agilidade e economia.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="group bg-gradient-to-r from-[#33aefe] to-[#00e2f6] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-[#00e2f6]/30 transition-all duration-300 flex items-center justify-center">
                <Download className="mr-2 group-hover:scale-110 transition-transform" size={20} />
                Baixar App
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              
              <button className="group bg-transparent border-2 border-[#33aefe] text-[#33aefe] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#33aefe] hover:text-white transition-all duration-300 flex items-center justify-center">
                <Car className="mr-2 group-hover:scale-110 transition-transform" size={20} />
                Ser Motorista Parceiro
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 justify-center lg:justify-start">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#00e2f6]">24h</div>
                <div className="text-gray-400">Disponível</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#00e2f6]">100+</div>
                <div className="text-gray-400">Bairros</div>
              </div>
            </div>
          </div>

          {/* Right content - Phone image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#33aefe]/20 to-[#00e2f6]/20 rounded-3xl blur-3xl"></div>
              <img 
                src="https://i.ibb.co/jZQBwDf9/celular-com-mapa.png" 
                alt="Celular com Google Maps" 
                className="relative max-w-sm w-full h-auto animate-pulse"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;