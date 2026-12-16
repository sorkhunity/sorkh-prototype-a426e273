import React from 'react';
import { Sparkles, Heart, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#0F172A] text-slate-400 border-t border-[#3B82F6]/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#3B82F6] to-[#3B82F6] flex items-center justify-center shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">کاراکترینو</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              پلتفرم تخصصی آموزش طراحی کاراکتر برای بازی و انیمیشن با هوش مصنوعی و ایلاستریتور. از صفر تا بازار کار بین‌المللی با مسیرهای یادگیری استاندارد.
            </p>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse"></span>
              سیستم هوش مصنوعی فعال و پایدار
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base border-r-2 border-[#3B82F6] pr-3">دسترسی سریع</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => { setActiveTab?.('courses'); window.location.hash = '#/courses'; }} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#3B82F6]" /> دوره‌های طراحی کاراکتر
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab?.('ai'); window.location.hash = '#/ai'; }} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#3B82F6]" /> دستیار هوش مصنوعی پرامپت
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab?.('submit-project'); window.location.hash = '#/submit-project'; }} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#3B82F6]" /> ارسال و بررسی پروژه
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab?.('pricing'); window.location.hash = '#/pricing'; }} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#3B82F6]" /> تعرفه‌ها و پلن‌های اشتراک
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base border-r-2 border-[#3B82F6] pr-3">موضوعات آموزشی</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => { setActiveTab?.('courses'); window.location.hash = '#/courses'; }}>مقدمات ایلاستریتور و برداری</li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => { setActiveTab?.('courses'); window.location.hash = '#/courses'; }}>طراحی کاراکتر دوبعدی بازی</li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => { setActiveTab?.('courses'); window.location.hash = '#/courses'; }}>انیمیشن‌سازی اسکلتی با اسپاین</li>
              <li className="hover:text-white transition-colors cursor-pointer" onClick={() => { setActiveTab?.('ai'); window.location.hash = '#/ai'; }}>مهندسی پرامپت کاراکتر AI</li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base border-r-2 border-[#3B82F6] pr-3">پشتیبانی و ارتباط</h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 text-[#0F172A] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span>support@characterino.ir</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 text-[#0F172A] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span dir="ltr">۰۲۱-۸۸۷۷۶۶۵۵</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 text-[#0F172A] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>تهران، برج فناوری اطلاعات کاراکترینو</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 border-t border-[#0F172A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © ۱۴۰۳ کاراکترینو (Characterino). تمام حقوق محفوظ است.
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>طراحی شده با</span>
            <Heart className="w-3.5 h-3.5 text-[#3B82F6] fill-[#3B82F6]" />
            <span>برای بازی‌سازان و هنرمندان دیجیتال ایران</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
