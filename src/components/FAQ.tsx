import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Como faço para ser motorista Viamobil?',
      answer: 'É simples! Baixe o app, faça seu cadastro com os documentos necessários e aguarde a aprovação. Todo o processo é online e rápido.'
    },
    {
      question: 'Como funciona o pagamento com maquininha?',
      answer: 'Nossa maquininha aceita todos os cartões com taxas competitivas. O pagamento é processado na hora e você recebe o valor diretamente na sua conta Sysbank.'
    },
    {
      question: 'Quais cidades estão disponíveis?',
      answer: 'Estamos em constante expansão! Começamos pelos bairros e comunidades menos atendidas das grandes cidades. Consulte a disponibilidade no app.'
    },
    {
      question: 'O que é o Sysbank?',
      answer: 'O Sysbank é nosso banco digital exclusivo para motoristas parceiros, oferecendo conta corrente gratuita, cartão com cashback, Pix ilimitado e antecipação de recebíveis.'
    },
    {
      question: 'Posso usar a Viamobil como passageiro?',
      answer: 'Sim! Baixe o app e tenha acesso a corridas, delivery e serviços de guincho nos bairros atendidos pela Viamobil.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-gray-300">
            Tire suas dúvidas sobre a Viamobil
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-700 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-800/50 transition-colors duration-300"
              >
                <span className="text-lg font-semibold text-white">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="text-[#00e2f6] flex-shrink-0" size={24} />
                ) : (
                  <ChevronDown className="text-[#00e2f6] flex-shrink-0" size={24} />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-gray-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;