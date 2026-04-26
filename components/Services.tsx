import React from 'react';
import { FileText, Stethoscope, Building, ShieldCheck, Stamp, Briefcase, ArrowLeft } from 'lucide-react';
import Image from 'next/image';

const services = [
  { icon: FileText, title: 'تجديد الإقامة والتأشيرات', desc: 'معالجة فورية وتجديد إقامات العمل والزيارات والتعامل مع الكفالات بأسرع الطرق المعمول بها.', className: 'md:col-span-2 md:row-span-2 p-10 bg-[#1a2d5a] text-white', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80' },
  { icon: Stethoscope, title: 'فحص طبي لرخصة القيادة', desc: 'تسهيل إجراءات الفحص الطبي المعتمد', className: 'md:col-span-1 bg-white p-8 border border-gray-100 text-[#1a2d5a]' },
  { icon: Building, title: 'تأسيس الشركات', desc: 'تأسيس السجلات التجارية وفق القوانين في وقت قياسي وبدون تعقيدات', className: 'md:col-span-1 bg-white p-8 border border-gray-100 text-[#1a2d5a]', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
  { icon: ShieldCheck, title: 'خدمات أبشر وبوابة العمل', desc: 'إدارة كافة خدمات الأنظمة الحكومية أونلاين', className: 'md:col-span-2 bg-[#f8f9fa] border border-gray-100 p-8 text-[#1a2d5a]' },
  { icon: Stamp, title: 'الوثائق الرسمية', desc: 'استخراج وتجديد الجوازات وشهادات الميلاد', className: 'md:col-span-1 bg-white p-8 border border-gray-100 text-[#1a2d5a]' },
  { icon: Briefcase, title: 'السفارات والقنصليات', desc: 'تصديقات وخدمات قنصلية بأسرع وقت لضمان سير أعمالك', className: 'md:col-span-2 bg-[#1a2d5a] text-white p-8', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16 flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a2d5a] mb-4">خدماتنا الشاملة</h2>
          <div className="w-24 h-1.5 bg-[#c9a227] rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 max-w-2xl">نقدم لك مجموعة متكاملة من الخدمات لإنهاء معاملاتك بسهولة ويسر، مع ضمان السرعة والموثوقية.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
          {services.map((s, i) => (
            <div key={i} className={`rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col justify-end min-h-[280px] ${s.className}`}>
              {s.image && (
                <>
                  <div className="absolute inset-0 z-0">
                    <Image src={s.image} alt={s.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className={`absolute inset-0 z-0 ${s.className.includes('text-white') ? 'bg-[#1a2d5a]/80' : 'bg-white/90'}`}></div>
                </>
              )}
              <div className="relative z-10 h-full flex flex-col">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${s.className.includes('text-white') ? 'bg-white/10 text-white' : 'bg-gray-50 text-[#c9a227]'}`}>
                  <s.icon strokeWidth={1.5} className="w-8 h-8" />
                </div>
                <div className="mt-auto">
                  <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                  <p className={`line-clamp-3 mb-6 ${s.className.includes('text-white') ? 'text-gray-200' : 'text-gray-600'}`}>{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
