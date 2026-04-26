import React from 'react';
import { Check } from 'lucide-react';
import Image from 'next/image';

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-white dark:bg-[#0a0f1e]">
      <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a2d5a] dark:text-white mb-6">لماذا تختار إنجاز؟</h2>
          <div className="w-20 h-1.5 bg-[#c9a227] rounded-full mb-8"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
            نحن نتفهم أهمية وقتك والمصداقية في التعاملات الرسمية. صممنا خدماتنا لتوفر لك الطمأنينة والإنجاز.
          </p>
          <ul className="space-y-6">
            {['سرعة استثنائية في الإنجاز', 'شفافية ومصداقية في الأسعار', 'متابعة مستمرة حتى انتهاء المعاملة', 'استشارة مجانية قبل البدء لتوجيهك للطريق الصحيح'].map((b, i) => (
              <li key={i} className="flex items-center gap-4 text-lg text-gray-700 dark:text-gray-300 font-medium bg-gray-50 dark:bg-gray-900 p-4 rounded-xl">
                <div className="bg-[#c9a227]/20 p-2 rounded-full text-[#c9a227]">
                  <Check size={24} />
                </div>
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
          <Image src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80" alt="فريق عمل احترافي" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a2d5a] via-transparent to-transparent opacity-80" />
          
          <div className="absolute bottom-10 left-10 right-10 bg-white/10 backdrop-blur-md border border-white/20 text-white p-8 rounded-2xl text-center">
            <div className="text-6xl font-bold mb-2 text-[#c9a227]">+5000</div>
            <div className="text-xl font-medium">معاملة منجزة بنجاح للعملاء</div>
          </div>
        </div>
      </div>
    </section>
  );
}
