import React from 'react';
import { MapPin, DollarSign, Users, Shield } from 'lucide-react';

const WhyChoose = () => {
  const reasons = [
    {
      icon: MapPin,
      title: 'Atende áreas que os grandes apps ignoram',
      description: 'Conectamos bairros e comunidades esquecidas pelos grandes aplicativos'
    },
    {
      icon: DollarSign,
      title: 'Motoristas com mais autonomia',
      description: 'Liberdade para trabalhar onde e quando quiser, com melhores ganhos'
    },
    {
      icon: Users,
      title: 'Atendimento próximo e confiável',
      description: 'Suporte humanizado e relacionamento próximo com nossa comunidade'
    },
    {
      icon: Shield,
      title: 'Conexão segura entre passageiros e prestadores',
      description: 'Tecnologia avançada garantindo segurança em todas as corridas'
    }
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-[#33aefe] to-[#00e2f6] bg-clip-text text-transparent">
              Tecnologia, inclusão e agilidade
            </span>
            <br />
            <span className="text-white">tudo no seu bairro.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="group bg-gray-900/40 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/60 transition-all duration-300 border border-gray-700 hover:border-[#33aefe]/50"
            >
              <div className="bg-gradient-to-br from-[#33aefe] to-[#00e2f6] rounded-2xl p-4 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                <reason.icon className="text-white" size={32} />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4">
                {reason.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;