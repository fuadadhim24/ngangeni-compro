import React from 'react';
import { Utensils, ShoppingBag, Bike } from 'lucide-react';

const ServiceInfo: React.FC = () => {
  const services = [
    {
      icon: <Utensils size={32} />,
      title: "Makan di Tempat",
      desc: "Tempat nyaman & bersih"
    },
    {
      icon: <ShoppingBag size={32} />,
      title: "Bawa Pulang",
      desc: "Kemasan aman & rapi"
    },
    {
      icon: <Bike size={32} />,
      title: "Siap Antar",
      desc: "Order via WhatsApp"
    }
  ];

  return (
    <section className="relative z-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 transform -translate-y-16">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-2xl shadow-xl border-b-4 border-red-600 flex items-center space-x-4 hover:transform hover:-translate-y-2 transition-all duration-300 ring-1 ring-black/5"
            >
              <div className="bg-red-50 p-4 rounded-full text-red-600 shadow-sm">
                {service.icon}
              </div>
              <div>
                <h3 className="font-bold text-lg text-stone-900 leading-tight">{service.title}</h3>
                <p className="text-stone-500 text-sm mt-1">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceInfo;