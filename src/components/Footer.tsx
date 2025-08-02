import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <img 
                src="https://i.ibb.co/XkM59fVK/logo-menor-falta-converter.png" 
                alt="Viamobil" 
                className="h-12 w-auto"
              />
              <img 
                src="https://i.ibb.co/Kz5mVfW8/logo-sys-bank.png" 
                alt="Sysbank" 
                className="h-10 w-auto"
              />
            </div>
            
            <p className="text-gray-300 mb-6 max-w-md">
              Mobilidade inteligente para bairros urbanos. Conectamos pessoas e soluções onde os grandes aplicativos não chegam.
            </p>
            
            <div className="text-2xl font-bold bg-gradient-to-r from-[#33aefe] to-[#00e2f6] bg-clip-text text-transparent">
              Tecnologia que te leva mais longe.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Links Úteis</h3>
            <div className="space-y-3">
              <a href="#" className="block text-gray-300 hover:text-[#00e2f6] transition-colors">
                Para Motoristas
              </a>
              <a href="#" className="block text-gray-300 hover:text-[#00e2f6] transition-colors">
                Baixar App
              </a>
              <a href="#" className="block text-gray-300 hover:text-[#00e2f6] transition-colors">
                Sysbank
              </a>
              <a href="#" className="block text-gray-300 hover:text-[#00e2f6] transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="block text-gray-300 hover:text-[#00e2f6] transition-colors">
                Política de Privacidade
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="text-[#00e2f6]" size={16} />
                <span className="text-gray-300">0800 123 4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-[#00e2f6]" size={16} />
                <span className="text-gray-300">contato@viamobil.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="text-[#00e2f6]" size={16} />
                <span className="text-gray-300">São Paulo, SP</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-3">Redes Sociais</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-[#00e2f6] transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-gray-300 hover:text-[#00e2f6] transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-gray-300 hover:text-[#00e2f6] transition-colors">
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Viamobil. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;