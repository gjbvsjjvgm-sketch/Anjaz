'use client';

import React, { useState } from 'react';
import { Phone, MapPin, Clock, MessageCircle, Send } from 'lucide-react';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('تم إرسال طلبك بنجاح! سنتواصل معك قريباً.');
    setTimeout(() => setFormStatus(null), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-[#0a0f1e]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16 flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a2d5a] dark:text-white mb-4">تواصل معنا</h2>
          <div className="w-24 h-1.5 bg-[#c9a227] rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl">نحن هنا للإجابة على استفساراتك وتقديم أفضل الخدمات بأسرع وقت.</p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-12 bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
          {/* Form */}
          <div className="flex-1 p-10 md:p-14 border-b lg:border-b-0 lg:border-l border-gray-100 dark:border-gray-800">
            <h3 className="text-2xl font-bold text-[#1a2d5a] dark:text-white mb-8">أرسل طلبك الآن</h3>
            {formStatus && (
              <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-xl font-medium border border-green-200 dark:border-green-800">
                {formStatus}
              </div>
            )}
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">الاسم الكريم</label>
                  <input type="text" required className="w-full p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-all dark:text-white" placeholder="اكتب اسمك هنا" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">رقم الجوال</label>
                  <input type="tel" required className="w-full p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-all dark:text-white" placeholder="05xxxxxxxx" style={{ direction: 'ltr', textAlign: 'left' }} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">نوع الخدمة</label>
                <select className="w-full p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-all dark:text-white">
                  <option>تجديد الإقامة والتأشيرات</option>
                  <option>فحص طبي</option>
                  <option>تأسيس شركات</option>
                  <option>خدمات أبشر وغيرها</option>
                  <option>أخرى</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">رسالتك (اختياري)</label>
                <textarea rows={4} className="w-full p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-[#c9a227] focus:ring-1 focus:ring-[#c9a227] transition-all resize-none dark:text-white" placeholder="تفاصيل الخدمة المطلوبة..."></textarea>
              </div>
              <button type="submit" className="w-full bg-[#1a2d5a] dark:bg-[#c9a227] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#111f42] dark:hover:bg-[#b08c20] transition-colors flex items-center justify-center gap-2">
                إرسال الطلب
                <Send size={20} className="rtl:rotate-180" />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex-1 p-10 md:p-14 bg-[#1a2d5a] text-white">
            <h3 className="text-2xl font-bold mb-10 text-white">معلومات الاتصال</h3>
            <div className="space-y-10">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-4 rounded-full text-[#c9a227]">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 mt-1 opacity-90">رقم الهاتف</h4>
                  <a href="tel:0533347976" className="text-2xl font-bold text-white hover:text-[#c9a227] block transition-colors" dir="ltr">0533347976</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#25D366]/20 p-4 rounded-full text-[#25D366]">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-3 mt-1 opacity-90">واتساب مباشر</h4>
                  <a href="https://wa.me/0533347976" className="bg-[#25D366] text-white px-8 py-3 rounded-full hover:bg-[#128C7E] transition-colors inline-block font-bold">
                    تواصل عبر واتساب
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-4 rounded-full text-[#c9a227]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 mt-1 opacity-90">العنوان الرئيسي</h4>
                  <p className="text-gray-300 leading-relaxed">المملكة العربية السعودية<br/>مدينة الرياض، طريق الملك فهد</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-4 rounded-full text-[#c9a227]">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 mt-1 opacity-90">ساعات العمل</h4>
                  <p className="text-gray-300">يومياً: 8:00 صباحاً – 9:00 مساءً<br/>الجمعة: مغلق</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
