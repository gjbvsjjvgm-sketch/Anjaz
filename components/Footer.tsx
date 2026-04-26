import React from 'react';
import { Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#111f42] text-white pt-20 pb-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-[#1a2d5a] font-bold text-xl shadow-inner">
                ع
              </div>
              <div className="font-extrabold text-2xl text-white">إنجاز</div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              مكتب إنجاز للخدمات العامة، شريكك الموثوق في إنهاء كافة المعاملات الحكومية والتجارية بسرعة واحترافية عالية.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6 text-white text-opacity-90">روابط سريعة</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-400 hover:text-[#c9a227] transition-colors">الرئيسية</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-[#c9a227] transition-colors">خدماتنا</a></li>
              <li><a href="#why-us" className="text-gray-400 hover:text-[#c9a227] transition-colors">لماذا نحن</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-[#c9a227] transition-colors">اتصل بنا</a></li>
            </ul>
          </div>
          <div>
             <h4 className="text-lg font-bold mb-6 text-white text-opacity-90">ابقى على تواصل</h4>
             <div className="space-y-4 text-gray-400">
               <p className="flex items-center gap-3"><MapPin size={18} className="text-[#c9a227]" /> الرياض، طريق الملك فهد</p>
               <p className="flex items-center gap-3"><Phone size={18} className="text-[#c9a227]" /> <span dir="ltr">0533347976</span></p>
               <p className="flex items-center gap-3"><Mail size={18} className="text-[#c9a227]" /> info@injazz-services.com</p>
             </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>جميع الحقوق محفوظة © 2025 مكتب إنجاز للخدمات العامة</p>
          <p className="bg-white/5 px-4 py-2 rounded-full text-xs">إخلاء مسؤولية: هذا الموقع غير تابع لأي جهة حكومية رسمية</p>
        </div>
      </div>
    </footer>
  );
}
