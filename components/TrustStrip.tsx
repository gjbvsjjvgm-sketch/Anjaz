import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function TrustStrip() {
  return (
    <section className="bg-gradient-to-r from-[#1a2d5a]/5 via-[#c9a227]/10 to-[#1a2d5a]/5 dark:from-[#c9a227]/5 dark:via-[#1a2d5a]/10 dark:to-[#c9a227]/5 py-12 border-y border-gray-100 dark:border-white/5">
      <div className="container mx-auto px-6 max-w-7xl flex flex-col items-center justify-center gap-4 text-[#1a2d5a] dark:text-white text-center">
        <ShieldCheck strokeWidth={1.5} size={48} className="text-[#c9a227] mb-2" />
        <p className="text-2xl md:text-3xl font-extrabold max-w-2xl">
          مكتب إنجاز مرخص ومعتمد ويعمل وفق الأنظمة والتعليمات الرسمية
        </p>
        <p className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 mt-2 bg-white dark:bg-gray-800 px-4 py-1.5 rounded-full shadow-sm border border-gray-100 dark:border-gray-700">
          ملاحظة: هذا الموقع ليس موقعاً حكومياً رسمياً، بل هو مكتب لتقديم وتخليص الخدمات العامة.
        </p>
      </div>
    </section>
  );
}
