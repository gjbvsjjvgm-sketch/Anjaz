'use client';

import React, { useState } from 'react';
import { 
  FileText, Stethoscope, Building, ShieldCheck, Stamp, Briefcase, 
  Settings, CheckCircle, Car, Users, Globe, CreditCard, 
  BriefcaseBusiness, Landmark, Scale, Gavel
} from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';

// Icon mapping for selection
const ICON_OPTIONS = {
  FileText, Stethoscope, Building, ShieldCheck, Stamp, Briefcase,
  Car, Users, Globe, CreditCard, BriefcaseBusiness, Landmark,
  Scale, Gavel, CheckCircle
};

type IconName = keyof typeof ICON_OPTIONS;

interface Service {
  id: number;
  iconName: IconName;
  title: string;
  desc: string;
  className: string;
  image?: string;
}

const initialServices: Service[] = [
  { id: 1, iconName: 'FileText', title: 'تجديد الإقامة والتأشيرات', desc: 'معالجة فورية وتجديد إقامات العمل والزيارات والتعامل مع الكفالات بأسرع الطرق المعمول بها.', className: 'md:col-span-2 md:row-span-2 p-10 bg-[#1a2d5a] text-white', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80' },
  { id: 2, iconName: 'Stethoscope', title: 'فحص طبي لرخصة القيادة', desc: 'تسهيل إجراءات الفحص الطبي المعتمد', className: 'md:col-span-1 bg-white dark:bg-gray-800 p-8 border border-gray-100 dark:border-gray-700 text-[#1a2d5a] dark:text-gray-100' },
  { id: 3, iconName: 'Building', title: 'تأسيس الشركات', desc: 'تأسيس السجلات التجارية وفق القوانين في وقت قياسي وبدون تعقيدات', className: 'md:col-span-1 bg-white dark:bg-gray-800 p-8 border border-gray-100 dark:border-gray-700 text-[#1a2d5a] dark:text-gray-100', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
  { id: 4, iconName: 'ShieldCheck', title: 'خدمات أبشر وبوابة العمل', desc: 'إدارة كافة خدمات الأنظمة الحكومية أونلاين', className: 'md:col-span-2 bg-[#f8f9fa] dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-8 text-[#1a2d5a] dark:text-gray-100' },
  { id: 5, iconName: 'Stamp', title: 'الوثائق الرسمية', desc: 'استخراج وتجديد الجوازات وشهادات الميلاد', className: 'md:col-span-1 bg-white dark:bg-gray-800 p-8 border border-gray-100 dark:border-gray-700 text-[#1a2d5a] dark:text-gray-100' },
  { id: 6, iconName: 'Briefcase', title: 'السفارات والقنصليات', desc: 'تصديقات وخدمات قنصلية بأسرع وقت لضمان سير أعمالك', className: 'md:col-span-2 bg-[#1a2d5a] text-white p-8', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80' },
];

export default function Services() {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [isEditing, setIsEditing] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<number | null>(null);

  const updateIcon = (serviceId: number, iconName: IconName) => {
    setServices(prev => prev.map(s => s.id === serviceId ? { ...s, iconName } : s));
    setEditingServiceId(null);
  };

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-[#0a0f1e]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a2d5a] dark:text-white">خدماتنا الشاملة</h2>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className={`p-2 rounded-full transition-colors ${isEditing ? 'bg-[#c9a227] text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-300'}`}
              title="تخصيص الأيقونات"
            >
              <Settings size={20} className={isEditing ? 'animate-spin' : ''} />
            </button>
          </div>
          <div className="w-24 h-1.5 bg-[#c9a227] rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl">نقدم لك مجموعة متكاملة من الخدمات لإنهاء معاملاتك بسهولة ويسر، مع ضمان السرعة والموثوقية.</p>
          {isEditing && (
            <p className="mt-4 text-sm font-bold text-[#c9a227] bg-[#c9a227]/10 px-4 py-2 rounded-full">
              وضع التعديل نشط: انقر على أي أيقونة لتغييرها
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
          {services.map((s, i) => {
            const IconComponent = ICON_OPTIONS[s.iconName];
            return (
              <div 
                key={s.id} 
                className={`rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col justify-end min-h-[280px] ${s.className}`}
              >
                {s.image && (
                  <>
                    <div className="absolute inset-0 z-0">
                      <Image src={s.image} alt={s.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className={`absolute inset-0 z-0 ${s.className.includes('text-white') ? 'bg-[#1a2d5a]/80' : 'bg-white/95 dark:bg-gray-800/95'}`}></div>
                  </>
                )}
                
                <div className="relative z-10 h-full flex flex-col">
                  {/* Icon Area */}
                  <div className="relative">
                    <button 
                      disabled={!isEditing}
                      onClick={() => setEditingServiceId(editingServiceId === s.id ? null : s.id)}
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-all relative ${
                        isEditing ? 'ring-2 ring-[#c9a227] ring-offset-2 cursor-pointer hover:scale-110' : ''
                      } ${s.className.includes('text-white') ? 'bg-white/10 text-white' : 'bg-gray-50 dark:bg-gray-700 text-[#c9a227]'}`}
                    >
                      <IconComponent strokeWidth={1.5} className="w-8 h-8" />
                      {isEditing && (
                        <div className="absolute -top-1 -right-1 bg-[#c9a227] text-white p-1 rounded-full shadow-lg">
                          <Settings size={10} />
                        </div>
                      )}
                    </button>

                    {/* Icon Selection Palette */}
                    <AnimatePresence>
                      {isEditing && editingServiceId === s.id && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.9, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9, y: 10 }}
                          className="absolute bottom-full left-0 mb-4 p-3 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 z-50 grid grid-cols-5 gap-2 w-max"
                        >
                          {Object.entries(ICON_OPTIONS).map(([name, Icon]) => (
                            <button
                              key={name}
                              onClick={() => updateIcon(s.id, name as IconName)}
                              className={`p-2 rounded-xl transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 ${s.iconName === name ? 'bg-[#c9a227]/20 text-[#c9a227]' : 'text-gray-400'}`}
                            >
                              <Icon size={18} />
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-auto">
                    <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                    <p className={`line-clamp-3 mb-6 ${s.className.includes('text-white') ? 'text-gray-200' : 'text-gray-600 dark:text-gray-400'}`}>{s.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
