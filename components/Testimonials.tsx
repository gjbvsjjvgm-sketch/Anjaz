import React from 'react';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const reviews = [
  { name: 'أحمد السعيد', service: 'تجديد إقامة', text: 'سرعة رهيبة في الإنجاز. تواصلت معهم في الصباح، واستلمت الإقامة المجددة في نفس اليوم. أنصح بهم بشدة.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80' },
  { name: 'عمر الماجد', service: 'تأسيس شركة', text: 'كانت خطوات التأسيس معقدة بالنسبة لي، لكن فريق إنجاز تولى كل شيء باحترافية وشفافية كاملة. شكراً لكم.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80' },
  { name: 'فيصل الغامدي', service: 'استخراج تأشيرة', text: 'تعامل راقي ومتابعة مستمرة. لم أضطر للذهاب لأي دائرة حكومية، أنهوا جميع الإجراءات نيابة عني.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80' }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white dark:bg-[#0a0f1e] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#c9a227]/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#1a2d5a]/5 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2"></div>
      
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16 flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a2d5a] dark:text-white mb-4">آراء عملائنا</h2>
          <div className="w-24 h-1.5 bg-[#c9a227] rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl">نفخر بثقة الآلاف من العملاء الذين اعتمدوا علينا في إنجاز معاملاتهم.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-gray-50 dark:bg-gray-900/50 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-shadow relative mt-10">
              <div className="absolute -top-10 right-8">
                <Image src={r.avatar} alt={r.name} width={80} height={80} className="w-20 h-20 object-cover rounded-2xl shadow-lg border-4 border-white dark:border-gray-800" />
              </div>
              <Quote className="text-[#1a2d5a]/10 dark:text-white/5 w-16 h-16 absolute top-8 left-8" />
              <div className="flex gap-1 mb-6 mt-10 text-[#c9a227]">
                {[...Array(5)].map((_, j) => <Star key={j} fill="currentColor" size={18} />)}
              </div>
              <p className="text-gray-700 dark:text-gray-300 font-medium leading-relaxed mb-6 block min-h-[80px]">&quot;{r.text}&quot;</p>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <h4 className="font-bold text-lg text-[#1a2d5a] dark:text-white">{r.name}</h4>
                <p className="text-sm font-bold text-[#c9a227] mt-1">{r.service}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
