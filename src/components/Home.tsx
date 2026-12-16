import React from 'react';
import { 
  Sparkles, Play, Award, CheckCircle2, ArrowRight, 
  BookOpen, Users, Star, ChevronLeft, ShieldCheck, Cpu 
} from 'lucide-react';
import { initialCourses, initialProjects } from '../data/seedData';

interface HomeProps {
  onNavigate: (route: string) => void;
  onSelectCourse: (courseId: string) => void;
}

export function Home({ onNavigate, onSelectCourse }: HomeProps) {
  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100" dir="rtl">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-12 pb-24 border-b border-[#0F172A]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#3B82F6]/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6 text-center lg:text-start">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#0F172A] text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>نسل جدید آموزش طراحی کاراکتر با هوش مصنوعی و ایلاستریتور</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
                ایده‌های خیالی‌تان را به <span className="text-[#3B82F6]">کاراکترهای حرفه‌ای</span> بازی تبدیل کنید
              </h1>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
                با پلتفرم تخصصی کاراکترینو، اصول طراحی وکتور در ایلاستریتور را بیاموزید و با دستیار هوش مصنوعی پرامپت‌نویسی پیشرفته، کاراکترهای منحصربه‌فرد برای صنعت گیم و انیمیشن خلق کنید.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <button
                  onClick={() => onNavigate?.('courses')}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white font-bold text-xs shadow-xl shadow-[#3B82F6]/25 transition flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>مشاهده و شروع دوره‌ها</span>
                </button>
                <button
                  onClick={() => onNavigate?.('ai')}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#0F172A] hover:bg-[#0F172A] text-white font-bold text-xs border border-slate-700 transition flex items-center justify-center gap-2"
                >
                  <Cpu className="w-4 h-4 text-[#3B82F6]" />
                  <span>تست دستیار هوش مصنوعی</span>
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#0F172A]/80">
                <div>
                  <div className="text-2xl font-extrabold text-white">۱,۲۰۰+</div>
                  <div className="text-xs text-slate-400 mt-1">هنرجوی فعال</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-white">۴۵+</div>
                  <div className="text-xs text-slate-400 mt-1">دوره تخصصی</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-white">۹۸٪</div>
                  <div className="text-xs text-slate-400 mt-1">رضایت هنرجویان</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#3B82F6] to-[#3B82F6] opacity-30 blur-2xl" />
              <div className="relative rounded-3xl overflow-hidden border border-[#0F172A] bg-[#0F172A] shadow-2xl">
                <img
                  src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg"
                  alt="Characterino AI & Illustration"
                  className="w-full h-[400px] object-cover hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/20 to-transparent flex flex-col justify-end p-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#3B82F6]/20 border border-[#3B82F6]/30 text-[#0F172A] text-[11px] font-bold w-fit mb-2">
                    <Star className="w-3.5 h-3.5 fill-[#3B82F6] text-[#3B82F6]" />
                    <span>پرفروش‌ترین دوره ماه</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">طراحی کاراکتر دو بعدی پیشرفته برای موتورهای بازی‌سازی</h3>
                  <p className="text-xs text-slate-300 mt-1">مدرس: آرش هنرور • شامل ۴۲ درس ویدیویی و فایل‌های AI</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Featured Courses Section */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#3B82F6] uppercase tracking-wider">مسیرهای یادگیری</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold">دوره‌های برگزیده کاراکترینو</h2>
          </div>
          <button
            onClick={() => onNavigate?.('courses')}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#3B82F6] hover:text-[#3B82F6] transition"
          >
            <span>مشاهده همه دوره‌ها</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {initialCourses.slice(0, 3).map(course => (
            <div
              key={course.id}
              onClick={() => onSelectCourse?.(course.id)}
              className="group rounded-3xl bg-[#0F172A] border border-[#0F172A] overflow-hidden hover:border-[#3B82F6]/50 transition cursor-pointer flex flex-col shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.coverImage}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-xl bg-[#0F172A]/80 backdrop-blur-md text-white text-[11px] font-semibold border border-[#0F172A]">
                  {course.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>مدرس: {course.instructor}</span>
                    <span className="px-2 py-0.5 rounded bg-[#3B82F6]/10 text-[#0F172A] font-bold">{course.level}</span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#3B82F6] transition">{course.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2">{course.description}</p>
                </div>
                <div className="pt-4 border-t border-[#0F172A] flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3B82F6]">{course.lessonsCount} درس ویدیویی</span>
                  <span className="text-sm font-extrabold text-white">
                    {course.price === 0 ? 'رایگان' : `${(course.price ?? 0).toLocaleString()} تومان`}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Assistant Banner */}
      <div className="py-16 bg-gradient-to-r from-[#0F172A]/40 via-[#0F172A] to-[#0F172A]/40 border-y border-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B82F6]/10 text-[#0F172A] text-xs font-semibold border border-[#3B82F6]/20">
                <Sparkles className="w-4 h-4" />
                <span>دستیار هوشمند پرامپت و ایده</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold">هرگز با صفحه خالی مواجه نشوید</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                با ابزار هوش مصنوعی کاراکترینو، می‌توانید جزئیات ظاهری، لباس، پالت رنگی و سبک هنری کاراکتر بازی خود را در ثانیه توصیف کنید و پرامپت‌های استاندارد برای میدجورنی یا ایلاستریتور دریافت کنید.
              </p>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3B82F6] flex-shrink-0" />
                  <span>تولید ایده بر اساس ژانر بازی (RPG، فانتزی، سایبرپانک، استراتژی)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3B82F6] flex-shrink-0" />
                  <span>پیشنهاد ترکیب رنگ و پالت تخصصی ایلاستریتور</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3B82F6] flex-shrink-0" />
                  <span>دریافت بازخورد آنی روی اسکچ‌ها و طرح‌های ارسالی</span>
                </li>
              </ul>
              <button
                onClick={() => onNavigate?.('ai')}
                className="px-8 py-3.5 rounded-2xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white font-bold text-xs shadow-lg shadow-[#3B82F6]/25 transition inline-flex items-center gap-2"
              >
                <span>شروع ایده‌پردازی با هوش مصنوعی</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="p-8 rounded-3xl bg-[#0F172A] border border-[#0F172A] space-y-6 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#3B82F6]/10 flex items-center justify-center text-[#0F172A] border border-[#3B82F6]/20">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">دستیار هوش مصنوعی کاراکترینو</h4>
                  <span className="text-[11px] text-[#3B82F6]">آماده پاسخ‌گویی</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-xs text-slate-300 space-y-2">
                <span className="text-[10px] font-bold text-[#3B82F6] block">پرامپت نمونه تولید شده:</span>
                <p className="font-mono text-slate-200" dir="ltr">
                  "Cyberpunk female assassin character concept, neon blue and dark violet armor, vector flat design style, Adobe Illustrator ready, 8k --ar 16:9"
                </p>
              </div>
              <div className="text-center">
                <span className="text-[11px] text-slate-400">به جمع هزاران طراح حرفه‌ای بازی بپیوندید</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Student Projects Preview */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-[#3B82F6] uppercase tracking-wider">نمونه کارهای هنرجویان</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold">آثار ارسالی و تاییدیه‌های اساتید</h2>
          <p className="text-xs sm:text-sm text-slate-400">
            هنرجویان پس از پایان هر دوره، پروژه‌های خود را ارسال کرده و بازخورد حرفه‌ای دریافت می‌کنند.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {initialProjects.map(proj => (
            <div key={proj.id} className="rounded-3xl bg-[#0F172A] border border-[#0F172A] overflow-hidden space-y-4 p-5 shadow-lg">
              <div className="relative h-48 rounded-2xl overflow-hidden">
                <img src={proj.imageUrl} alt={proj.courseTitle} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-xl bg-[#3B82F6]/90 text-white text-[11px] font-bold backdrop-blur-md">
                  {proj.status === 'approved' ? 'تایید شده استاد' : 'در انتظار بررسی'}
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-white">{proj.courseTitle}</h4>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>هنرجو: {proj.studentName}</span>
                  <span className="text-[11px] text-[#3B82F6] font-semibold">{proj.grade ? `نمره: ${proj.grade}/100` : ''}</span>
                </div>
                {proj.feedback && (
                  <p className="text-xs text-slate-300 p-3 rounded-xl bg-[#0F172A] border border-[#0F172A]/80 italic">
                    «{proj.feedback}»
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
