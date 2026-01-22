import React from 'react';
import { SECTION_ID } from '../types';
import { CheckCircle2 } from 'lucide-react';

const AboutSection: React.FC = () => {
  const features = [
    "Resep Warisan Keluarga",
    "Bahan Segar Setiap Hari",
    "Tanpa Bahan Pengawet",
    "Harga Ramah di Kantong"
  ];

  return (
    <section id={SECTION_ID.ABOUT} className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-red-50 rounded-full blur-3xl -z-10"></div>
            
            <div className="grid grid-cols-2 gap-4 rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1541592106381-b31e9674c0e5?auto=format&fit=crop&w=400&q=80" 
                alt="Suasana Warung" 
                className="rounded-3xl shadow-xl w-full h-64 object-cover mt-12 border-4 border-white"
              />
              <img 
                src="https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=400&q=80" 
                alt="Chef Memasak" 
                className="rounded-3xl shadow-xl w-full h-64 object-cover border-4 border-white"
              />
            </div>
            {/* Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-red-900 p-6 rounded-full shadow-2xl border-4 border-white text-center w-40 h-40 flex flex-col justify-center items-center transform hover:scale-110 transition-transform">
              <span className="text-4xl font-black font-cursive">10+</span>
              <span className="text-xs font-bold uppercase tracking-wider">Tahun Berdiri</span>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <span className="text-red-600 font-bold tracking-wider uppercase text-sm">Tentang Kami</span>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mt-2 mb-6 font-cursive">
              Lebih Dari Sekadar <br/> Semangkuk Mie
            </h2>
            <p className="text-stone-600 mb-6 leading-relaxed text-lg">
              Warung Mie Ngangeni didirikan dengan satu tujuan sederhana: menghadirkan cita rasa <span className="font-bold text-red-600">Mie Ayam</span> dan <span className="font-bold text-red-600">Bakso Solo</span> yang otentik dan bikin kangen. Kami percaya bahwa makanan enak berawal dari bahan berkualitas.
            </p>
            <p className="text-stone-600 mb-8 leading-relaxed">
              Setiap helai mie kami buat sendiri setiap pagi, dipadukan dengan bumbu rempah rahasia yang dimasak perlahan. Kenyamanan pelanggan adalah prioritas kami, menjadikan setiap kunjungan terasa seperti pulang ke rumah.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-3 bg-stone-50 rounded-xl">
                  <CheckCircle2 className="text-red-500 fill-red-100" size={24} />
                  <span className="text-stone-800 font-semibold">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-stone-100 flex items-center space-x-12">
              <div className="text-center">
                <span className="block text-4xl font-black text-red-600 font-cursive">500+</span>
                <span className="text-stone-500 text-sm font-medium uppercase tracking-wide">Porsi/Hari</span>
              </div>
               <div className="text-center">
                <span className="block text-4xl font-black text-red-600 font-cursive">4.8</span>
                <span className="text-stone-500 text-sm font-medium uppercase tracking-wide">Rating Google</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;