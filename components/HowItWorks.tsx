import React from 'react';

const steps = [
  { num: '١', title: 'تواصل معنا', desc: 'أخبرنا بنوع المعاملة المطلوبة وسنقوم بالرد فوراً.' },
  { num: '٢', title: 'نراجع ونبدأ', desc: 'نستلم الأوراق ونبدأ بإجراءات التخليص فوراً بخبرة وكفاءة.' },
  { num: '٣', title: 'استلم معاملتك', desc: 'نرسل لك الوثيقة أو الإنجاز النهائي أينما كنت.' }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-[#1a2d5a] text-white">
      <div className="container mx-auto px-6 max-w-7xl text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">كيف نعمل؟</h2>
        <div className="w-24 h-1.5 bg-[#c9a227] rounded-full mx-auto mb-16"></div>
        <div className="flex flex-col md:flex-row justify-center items-start gap-8 relative">
          {/* Subtle connecting line for desktop */}
          <div className="hidden md:block absolute top-[44px] left-[15%] right-[15%] h-0.5 bg-[#25407d] -z-0"></div>
          
          {steps.map((step, i) => (
            <div key={i} className="flex-1 flex flex-col items-center z-10 p-6 w-full">
              <div className="w-[88px] h-[88px] bg-[#c9a227] text-white rounded-full flex items-center justify-center text-3xl font-bold mb-8 shadow-lg ring-8 ring-[#1a2d5a] z-10 transition-transform duration-300 hover:scale-110">
                {step.num}
              </div>
              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-300 font-medium leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
