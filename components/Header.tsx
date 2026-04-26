import React from 'react';
import { Phone, MessageCircle, Menu } from 'lucide-react';
import DarkModeToggle from './DarkModeToggle';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-[#1a2d5a]/90 backdrop-blur-md border-b border-gray-100 dark:border-white/10 shadow-sm transition-all duration-300">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1a2d5a] dark:bg-[#c9a227] rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-inner">
            ع
          </div>
          <div className="font-extrabold text-2xl text-[#1a2d5a] dark:text-white">إنجاز</div>
        </div>
        
        <div className="hidden md:flex gap-8 text-gray-700 dark:text-gray-200 font-medium">
          <a href="#home" className="hover:text-[#c9a227] transition-colors">الرئيسية</a>
          <a href="#services" className="hover:text-[#c9a227] transition-colors">خدماتنا</a>
          <a href="#why-us" className="hover:text-[#c9a227] transition-colors">لماذا إنجاز</a>
          <a href="#contact" className="hover:text-[#c9a227] transition-colors">تواصل معنا</a>
        </div>
        
        <div className="hidden md:flex items-center gap-4">
          <DarkModeToggle />
          <a href="tel:0533347976" className="flex items-center gap-2 text-[#1a2d5a] dark:text-[#c9a227] hover:opacity-80 font-bold transition-all" dir="ltr">
            0533347976 <Phone size={18} />
          </a>
          <a href="https://wa.me/0533347976" className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full hover:bg-[#128C7E] transition-colors shadow-md shadow-[#25D366]/20 font-bold">
            <MessageCircle size={18} />
            واتساب مباشر
          </a>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <DarkModeToggle />
          <button className="text-[#1a2d5a] dark:text-white">
            <Menu size={28} />
          </button>
        </div>
      </nav>
    </header>
  );
}
