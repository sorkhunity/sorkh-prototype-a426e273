import React from 'react';
import { 
  BookOpen, Star, Clock, CheckCircle2, Play, ChevronLeft, 
  Sparkles, ArrowRight, Video, FileText, Award, UserCheck, Shield
} from 'lucide-react';
import { initialCourses, getCourseLessons } from '../data/seedData';

interface CourseDetailProps {
  courseId: string;
  currentUser: any;
  onBack: () => void;
  onOpenAuth: () => void;
}

export function CourseDetail({ courseId, currentUser, onBack, onOpenAuth }: CourseDetailProps) {
  const course = initialCourses.find(c => c.id === courseId) || initialCourses[0];
  const lessons = getCourseLessons(course.id);
  const [activeLesson, setActiveLesson] = React.useState(lessons[0]);
  const [completedLessons, setCompletedLessons] = React.useState<string[]>([]);
  const [isEnrolled, setIsEnrolled] = React.useState(false);

  const toggleLessonComplete = (lessonId: string) => {
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(completedLessons.filter(id => id !== lessonId));
    } else {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  const progressPercent = Math.round((completedLessons.length / lessons.length) * 100);

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 py-8 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Back and Breadcrumbs */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-xs font-bold text-slate-300 hover:text-white hover:border-slate-700 transition shadow"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به کاتالوگ دوره‌ها</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>دوره‌ها</span>
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="text-[#3B82F6] font-semibold">{course.category}</span>
          </div>
        </div>

        {/* Hero Course Header */}
        <div className="rounded-3xl bg-[#0F172A] border border-[#0F172A] p-6 sm:p-8 grid lg:grid-cols-3 gap-8 items-center shadow-2xl">
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B82F6]/10 text-[#0F172A] text-xs font-bold border border-[#3B82F6]/20">
              <Sparkles className="w-4 h-4" />
              <span>{course.level}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">{course.title}</h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{course.description}</p>
            
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-[#3B82F6]" />
                <span>مدرس: {course.instructor}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#3B82F6]" />
                <span>{course.lessonsCount} درس تخصصی</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-[#3B82F6] fill-current" />
                <span>۴.۹ (امتیاز هنرجویان)</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0F172A] p-6 border border-[#0F172A] flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span>پیشرفت یادگیری شما</span>
                <span className="text-[#3B82F6]">{progressPercent}%</span>
              </div>
              <div className="w-full h-2.5 bg-[#0F172A] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#3B82F6] transition-all duration-500" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500">
                {completedLessons.length} از {lessons.length} درس تکمیل شده است
              </p>
            </div>

            {!isEnrolled ? (
              <button
                onClick={() => {
                  if (!currentUser) {
                    onOpenAuth?.();
                  } else {
                    setIsEnrolled(true);
                  }
                }}
                className="w-full py-3.5 rounded-2xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white font-bold text-xs transition shadow-lg shadow-[#3B82F6]/30 flex items-center justify-center gap-2"
              >
                <span>شروع یادگیری این دوره</span>
                <Play className="w-4 h-4 fill-current" />
              </button>
            ) : (
              <div className="p-3 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#0F172A] text-xs text-center font-semibold">
                شما در این دوره ثبت‌نام کرده‌اید ✓
              </div>
            )}
          </div>
        </div>

        {/* Main Lesson Player & Curriculum */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Video Player & Active Lesson Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl bg-[#0F172A] border border-[#0F172A] overflow-hidden shadow-2xl">
              {/* Simulated Video Player */}
              <div className="relative aspect-video bg-[#0F172A] flex items-center justify-center overflow-hidden group">
                <img
                  src={course.coverImage}
                  alt={activeLesson.title}
                  className="w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent" />
                
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-3 p-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#3B82F6] text-white flex items-center justify-center shadow-xl shadow-[#3B82F6]/50 group-hover:scale-110 transition cursor-pointer">
                    <Play className="w-7 h-7 fill-current mr-0.5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[#3B82F6] uppercase tracking-wider">{activeLesson.title}</span>
                    <p className="text-xs text-slate-300">مدت ویدیو: {activeLesson.duration}</p>
                  </div>
                </div>
              </div>

              {/* Lesson Description */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-white mb-1">{activeLesson.title}</h2>
                    <p className="text-xs text-slate-400">بخش آموزشی شماره {lessons.findIndex(l => l.id === activeLesson.id) + 1}</p>
                  </div>

                  <button
                    onClick={() => toggleLessonComplete(activeLesson.id)}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition flex items-center gap-2 border ${
                      completedLessons.includes(activeLesson.id)
                        ? 'bg-[#3B82F6]/10 border-[#3B82F6]/30 text-[#0F172A]'
                        : 'bg-[#0F172A] border-[#0F172A] text-slate-300 hover:bg-[#0F172A]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{completedLessons.includes(activeLesson.id) ? 'تکمیل شده' : 'علامت‌گذاری به عنوان تکمیل'}</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#0F172A] border border-[#0F172A] space-y-3">
                  <h3 className="text-xs font-bold text-slate-300 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#3B82F6]" />
                    <span>خلاصه مباحث و نکات کلیدی این درس:</span>
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {activeLesson.content}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Curriculum Sidebar */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-[#0F172A] border border-[#0F172A] p-6 space-y-6 sticky top-24 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Video className="w-4 h-4 text-[#3B82F6]" />
                  <span>سرفصل‌های آموزشی دوره</span>
                </h3>
                <span className="text-xs text-slate-400">{lessons.length} درس</span>
              </div>

              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {lessons.map((lesson, idx) => {
                  const isCurrent = activeLesson.id === lesson.id;
                  const isDone = completedLessons.includes(lesson.id);

                  return (
                    <div
                      key={lesson.id}
                      onClick={() => setActiveLesson(lesson)}
                      className={`p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${
                        isCurrent
                          ? 'bg-[#3B82F6]/10 border-[#3B82F6] text-white'
                          : 'bg-[#0F172A] border-[#0F172A] text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                          isDone ? 'bg-[#3B82F6] text-[#0F172A]' : isCurrent ? 'bg-[#3B82F6] text-white' : 'bg-[#0F172A] text-slate-400'
                        }`}>
                          {isDone ? '✓' : idx + 1}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold truncate">{lesson.title}</h4>
                          <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3" />
                            {lesson.duration}
                          </span>
                        </div>
                      </div>

                      {isCurrent && (
                        <span className="text-[10px] px-2 py-1 rounded bg-[#3B82F6] text-white font-semibold shrink-0">
                          در حال پخش
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-[#0F172A] border border-[#0F172A] space-y-2 text-center">
                <Award className="w-6 h-6 text-[#3B82F6] mx-auto" />
                <h4 className="text-xs font-bold text-white">گواهی پایان دوره</h4>
                <p className="text-[11px] text-slate-400">با تکمیل ۱۰۰٪ دروس، گواهی رسمی صادر خواهد شد.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
