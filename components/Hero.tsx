import React from 'react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="relative h-[80vh] flex items-center">
      <Image
        src="https://images.unsplash.com/photo-1541888057287-251c2eb22606?q=80&w=1600&h=900&auto=format&fit=crop"
        alt="Hero background"
        fill
        className="object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a2d5a]/90 to-black/60 rtl:from-black/60 rtl:to-[#1a2d5a]/90" />
      <div className="container mx-auto px-6 relative z-10 text-white">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">أنجز معاملاتك الحكومية في أقل وقت</h1>
        <p className="text-xl mb-8">نخلص معاملاتك بدلاً عنك — بدون تعقيد، بدون انتظار</p>
        <div className="flex flex-wrap gap-4 md:gap-8 mb-12 text-sm md:text-lg font-medium text-gray-200">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">✓ خبرة +10 سنوات</div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">✓ خدمة 24/7</div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">✓ معتمدون رسمياً</div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">✓ +5000 عميل راضٍ</div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="tel:0533347976" className="bg-[#c9a227] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#b08c20] transition-colors shadow-lg shadow-[#c9a227]/30 text-center flex items-center justify-center gap-2">
            اتصل الآن
          </a>
          <a href="https://wa.me/0533347976" className="bg-white text-[#1a2d5a] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg text-center flex items-center justify-center gap-2 border border-transparent hover:border-gray-200">
            واتساب مباشر
          </a>
        </div>
      </div>
    </section>
  );
}
