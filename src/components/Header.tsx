import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="https://i.ibb.co/XkM59fVK/logo-menor-falta-converter.png" 
              alt="Viamobil" 
              className="h-16 w-auto md:h-16 h-12"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#solucoes" className="text-gray-300 hover:text-[#00e2f6] transition-colors duration-300">
              Soluções
            </a>
            <a href="#motoristas" className="text-gray-300 hover:text-[#00e2f6] transition-colors duration-300">
              Para Motoristas
            </a>
            <a href="#sysbank" className="text-gray-300 hover:text-[#00e2f6] transition-colors duration-300">
              Sysbank
            </a>
            <a href="#app" className="text-gray-300 hover:text-[#00e2f6] transition-colors duration-300">
              Baixar App
            </a>
            <button className="bg-gradient-to-r from-[#33aefe] to-[#00e2f6] text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-[#00e2f6]/25 transition-all duration-300">
              Ser Motorista
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-3 pb-3">
            <div className="flex flex-col space-y-2">
              <a href="#solucoes" className="text-gray-300 hover:text-[#00e2f6] transition-colors duration-300">
                Soluções
              </a>
              <a href="#motoristas" className="text-gray-300 hover:text-[#00e2f6] transition-colors duration-300">
                Para Motoristas
              </a>
              <a href="#sysbank" className="text-gray-300 hover:text-[#00e2f6] transition-colors duration-300">
                Sysbank
              </a>
              <a href="#app" className="text-gray-300 hover:text-[#00e2f6] transition-colors duration-300">
                Baixar App
              </a>
              <button className="bg-gradient-to-r from-[#33aefe] to-[#00e2f6] text-white px-5 py-2 rounded-full font-semibold mt-2 w-full text-sm">
                Ser Motorista
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;