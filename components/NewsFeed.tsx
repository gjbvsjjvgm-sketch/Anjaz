'use client';

import React, { useEffect, useState } from 'react';
import { Newspaper, Calendar, ExternalLink, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  link: string;
  source: string;
}

export default function NewsFeed() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating an API fetch from a government news portal or general services updates
    const fetchNews = async () => {
      try {
        setLoading(true);
        // In a real scenario, you'd fetch from an API like:
        // const res = await fetch('https://api.example.com/govt-updates');
        // const data = await res.json();
        
        // Mock data representing typical news for a Gonsal office
        const mockNews: NewsItem[] = [
          {
            id: '1',
            title: 'تحديثات جديدة في منصة أبشر لأصحاب الأعمال',
            date: '2024-05-15',
            excerpt: 'أعلنت منصة أبشر عن إضافة حزمة من الخدمات الجديدة التي تسهل على أصحاب الأعمال إدارة تصاريح العمل وتجديد الإقامات.',
            link: 'https://absher.sa',
            source: 'أبشر'
          },
          {
            id: '2',
            title: 'اتمتة إجراءات تأسيس الشركات عبر منصة قوى',
            date: '2024-05-12',
            excerpt: 'وزارة الموارد البشرية تطلق تحديثاً جديداً لميكنة إجراءات التأسيس بالكامل لتقليل الوقت المستغرق.',
            link: 'https://qiwa.sa',
            source: 'منصة قوى'
          },
          {
            id: '3',
            title: 'تذكير: انتهاء مهلة تحديث بيانات السجلات التجارية',
            date: '2024-05-10',
            excerpt: 'تدعو وزارة التجارة كافة المنشآت إلى تحديث بياناتها قبل نهاية الشهر الجاري لتجنب الغرامات.',
            link: 'https://mc.gov.sa',
            source: 'وزارة التجارة'
          }
        ];

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        setNews(mockNews);
      } catch (error) {
        console.error('Failed to fetch news:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <section className="py-24 bg-white dark:bg-[#0a0f1e]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-extrabold text-[#1a2d5a] dark:text-white mb-2">آخر الأخبار والتحديثات</h2>
            <div className="w-20 h-1 bg-[#c9a227] rounded-full"></div>
          </div>
          <Newspaper className="text-gray-300 dark:text-gray-700 w-12 h-12" />
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <Loader2 className="w-10 h-10 animate-spin mb-4 text-[#c9a227]" />
            <p>جاري تحميل آخر التحديثات...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 dark:bg-[#111827] rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all group"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#c9a227] mb-3 uppercase tracking-wider">
                  <span className="bg-[#c9a227]/10 px-2 py-1 rounded">{item.source}</span>
                  <div className="flex items-center gap-1 text-gray-400">
                    <Calendar size={12} />
                    {item.date}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#1a2d5a] dark:text-white mb-4 group-hover:text-[#c9a227] transition-colors line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm line-clamp-3 leading-relaxed">
                  {item.excerpt}
                </p>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#1a2d5a] dark:text-[#c9a227] font-bold text-sm hover:underline"
                >
                  اقرأ المزيد
                  <ExternalLink size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
