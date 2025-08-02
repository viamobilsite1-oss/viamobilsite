import React from 'react';
import { Smartphone, Download } from 'lucide-react';

const DownloadApp = () => {
  return (
    <section id="app" className="py-16 lg:py-24 bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="bg-gradient-to-br from-[#33aefe] to-[#00e2f6] rounded-3xl p-4 w-fit mx-auto mb-8">
            <Smartphone className="text-white" size={48} />
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-[#33aefe] to-[#00e2f6] bg-clip-text text-transparent">
              Baixe a Viamobil
            </span>
            <br />
            <span className="text-white">e transforme sua forma de se mover.</span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-12">
            Com apenas um toque, você chama motoboy, guincho ou corrida nos bairros.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-lg mx-auto">
          <button className="group bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-[#33aefe]/50 rounded-2xl p-4 flex items-center space-x-4 transition-all duration-300 w-full sm:w-auto">
            <div className="bg-gradient-to-br from-[#33aefe] to-[#00e2f6] rounded-xl p-3">
              <Download className="text-white" size={24} />
            </div>
            <div className="text-left">
              <div className="text-xs text-gray-400 uppercase tracking-wide">Baixar no</div>
              <div className="text-white font-semibold text-lg">Google Play</div>
            </div>
          </button>

          <button className="group bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-[#33aefe]/50 rounded-2xl p-4 flex items-center space-x-4 transition-all duration-300 w-full sm:w-auto">
            <div className="bg-gradient-to-br from-[#33aefe] to-[#00e2f6] rounded-xl p-3">
              <Download className="text-white" size={24} />
            </div>
            <div className="text-left">
              <div className="text-xs text-gray-400 uppercase tracking-wide">Baixar na</div>
              <div className="text-white font-semibold text-lg">App Store</div>
            </div>
          </button>
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-400">
            Disponível para Android e iOS
          </p>
        </div>
      </div>
    </section>
  );
};

export default DownloadApp;