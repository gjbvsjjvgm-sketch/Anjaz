import React from 'react';
import { Phone, MessageCircle, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1a2d5a] rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-inner">
            ع
          </div>
          <div className="font-extrabold text-2xl text-[#1a2d5a]">إنجاز</div>
        </div>
        
        <div className="hidden md:flex gap-8 text-gray-700 font-medium">
          <a href="#home" className="hover:text-[#c9a227] transition-colors">الرئيسية</a>
          <a href="#services" className="hover:text-[#c9a227] transition-colors">خدماتنا</a>
          <a href="#why-us" className="hover:text-[#c9a227] transition-colors">لماذا إنجاز</a>
          <a href="#contact" className="hover:text-[#c9a227] transition-colors">تواصل معنا</a>
        </div>
        
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:0533347976" className="flex items-center gap-2 text-[#1a2d5a] hover:text-[#c9a227] font-bold transition-colors" dir="ltr">
            0533347976 <Phone size={18} />
          </a>
          <a href="https://wa.me/0533347976" className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full hover:bg-[#128C7E] transition-colors shadow-md shadow-[#25D366]/20 font-bold">
            <MessageCircle size={18} />
            واتساب مباشر
          </a>
        </div>

        <button className="md:hidden text-[#1a2d5a]">
          <Menu size={28} />
        </button>
      </nav>
    </header>
  );
}
