import React from 'react';
import { 
  BookOpen, Search, Filter, Star, Clock, 
  CheckCircle2, Play, ChevronLeft, Sparkles 
} from 'lucide-react';
import { initialCourses } from '../data/seedData';

interface CoursesProps {
  onSelectCourse: (courseId: string) => void;
}

export function Courses({ onSelectCourse }: CoursesProps) {
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  const [searchQuery, setSearchQuery] = React.useState('');

  const categories = [
    { id: 'all', label: 'همه دوره‌ها' },
    { id: 'مقدماتی', label: 'مقدماتی ایلاستریتور' },
    { id: 'پیشرفته', label: 'پیشرفته گیم آرتیست' },
    { id: 'انیمیشن', label: 'انیمیشن دو‌بعدی' },
    { id: 'هوش مصنوعی', label: 'هوش مصنوعی در طراحی' }
  ];

  const filteredCourses = initialCourses.filter(c => {
    const matchCat = selectedCategory === 'all' || c.category.includes(selectedCategory);
    const matchSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 py-12" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="space-y-3 text-center sm:text-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B82F6]/10 text-[#0F172A] text-xs font-bold border border-[#3B82F6]/20">
            <BookOpen className="w-4 h-4" />
            <span>کاتالوگ تخصصی دوره‌ها</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">آموزش گام‌به‌گام طراحی کاراکتر</h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            از مبتدی تا ورود به بازار کار گیم و انیمیشن؛ تمامی دوره‌ها شامل فایل‌های وکتور AI، ویدیوهای باکیفیت و تمرین‌های عملی هستند.
          </p>
        </div>

        {/* Search & Filters Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-3xl bg-[#0F172A] border border-[#0F172A] shadow-xl">
          <div className="relative w-full md:w-96">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="جستجو در نام دوره، ابزار یا مبحث..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pr-11 pl-4 py-3 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-xs text-slate-200 focus:outline-none focus:border-[#3B82F6] transition"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-semibold transition whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#3B82F6] text-white shadow-md shadow-[#3B82F6]/30'
                    : 'bg-[#0F172A] text-slate-400 hover:text-white border border-[#0F172A]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-20 rounded-3xl bg-[#0F172A] border border-[#0F172A] space-y-4">
            <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-300">دوره‌ای با این مشخصات یافت نشد</h3>
            <p className="text-xs text-slate-500">لطفاً کلیدواژه یا دسته‌بندی دیگری را امتحان کنید.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map(course => (
              <div
                key={course.id}
                onClick={() => onSelectCourse?.(course.id)}
                className="group rounded-3xl bg-[#0F172A] border border-[#0F172A] overflow-hidden hover:border-[#3B82F6]/50 transition cursor-pointer flex flex-col shadow-xl"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={course.coverImage}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-xl bg-[#0F172A]/80 backdrop-blur-md text-white text-[11px] font-semibold border border-[#0F172A]">
                    {course.category}
                  </div>
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-xl bg-[#3B82F6] text-white text-[11px] font-bold shadow-lg">
                    {course.level}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>مدرس: {course.instructor}</span>
                      <span className="flex items-center gap-1 text-[#3B82F6] font-bold">
                        <Star className="w-3.5 h-3.5 fill-[#3B82F6]" />
                        <span>۴.۹</span>
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white group-hover:text-[#3B82F6] transition leading-snug">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#0F172A] flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Clock className="w-4 h-4 text-[#3B82F6]" />
                      <span>{course.lessonsCount} درس تخصصی</span>
                    </div>
                    <span className="text-sm font-extrabold text-[#3B82F6]">
                      {course.price === 0 ? 'رایگان' : `${(course.price ?? 0).toLocaleString()} تومان`}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
