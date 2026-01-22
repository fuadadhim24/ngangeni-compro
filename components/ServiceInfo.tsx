import React from 'react';
import { Utensils, ShoppingBag } from 'lucide-react';

const ServiceInfo: React.FC = () => {
  const goFoodLink = "https://gofood.co.id/mojokerto/restaurant/warung-bakso-dan-mie-ngangeni-kemlagi-02717c29-a2da-4422-b5a7-a53b7d9c7d1f";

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
      icon: (
        <div className="flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="50" fill="#EE2737"/>
            <path d="M72.5 50C72.5 62.4264 62.4264 72.5 50 72.5C37.5736 72.5 27.5 62.4264 27.5 50C27.5 37.5736 37.5736 27.5 50 27.5C62.4264 27.5 72.5 37.5736 72.5 50Z" fill="white"/>
            <path d="M50 62C56.6274 62 62 56.6274 62 50C62 43.3726 56.6274 38 50 38C43.3726 38 38 43.3726 38 50C38 56.6274 43.3726 62 50 62Z" fill="#EE2737"/>
          </svg>
        </div>
      ),
      title: "Pesan GoFood",
      desc: "Kini tersedia di GoFood",
      link: goFoodLink,
      isExternal: true
    }
  ];

  return (
    <section className="relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 transform -translate-y-16">
          {services.map((service, index) => {
            const Content = (
              <div className="flex items-center space-x-4">
                <div className="bg-red-50 p-4 rounded-full text-red-600 shadow-sm flex-shrink-0">
                  {service.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-stone-900 leading-tight">{service.title}</h3>
                  <p className="text-stone-500 text-sm mt-1">{service.desc}</p>
                </div>
              </div>
            );

            const cardClass = "bg-white p-6 rounded-2xl shadow-xl border-b-4 border-red-600 transition-all duration-300 ring-1 ring-black/5 block hover:transform hover:-translate-y-2";

            if (service.isExternal) {
              return (
                <a 
                  key={index} 
                  href={service.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`${cardClass} border-red-500 bg-red-50/30 hover:bg-red-50`}
                >
                  {Content}
                </a>
              );
            }

            return (
              <div key={index} className={cardClass}>
                {Content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceInfo;