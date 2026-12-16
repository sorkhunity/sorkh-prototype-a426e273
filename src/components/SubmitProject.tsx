import React, { useState, useEffect } from 'react';
import { 
  Send, Image as ImageIcon, CheckCircle2, Clock, XCircle, 
  Sparkles, AlertCircle, RefreshCw, Eye 
} from 'lucide-react';

interface SubmitProjectProps {
  currentUser: any;
  onOpenAuth: () => void;
}

export function SubmitProject({ currentUser = {}, onOpenAuth }: SubmitProjectProps) {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [title, setTitle] = useState('');
  const [courseTitle, setCourseTitle] = useState('طراحی کاراکتر فانتزی دوبعدی');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedImagePreset, setSelectedImagePreset] = useState('');

  const presetImages = [
    { label: 'کلاس و تمرین کاراکترسازی', url: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg' },
    { label: 'طراحی استودیویی کاراکتر', url: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg' },
    { label: 'پروژه وکتور پیشرفته', url: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg' },
  ];

  const fetchProjects = async () => {
    try {
      const res = await db.query('projects', { order: { field: 'created_at', dir: 'desc' } });
      setProjects(res.rows);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
    const unsub = db.subscribe('projects', () => {
      fetchProjects();
    });
    return () => unsub();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth?.();
      return;
    }
    if (!title.trim() || !imageUrl.trim()) {
      setError('لطفا عنوان پروژه و تصویر کاراکتر را وارد کنید.');
      return;
    }

    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      await db.insert('projects', {
        student_name: currentUser.name || 'هنرجوی کاراکترینو',
        course_title: courseTitle,
        image_url: imageUrl,
        description: description,
        status: 'pending',
        feedback: 'در صف بررسی استاد...'
      });

      setSuccess('پروژه شما با موفقیت ارسال شد و در صف بازبینی استاد قرار گرفت.');
      setTitle('');
      setDescription('');
      setImageUrl('');
      setSelectedImagePreset('');
      fetchProjects();
    } catch (err: any) {
      setError(err?.message || 'خطا در ارسال پروژه. لطفا دوباره تلاش کنید.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 py-10 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B82F6]/10 text-[#0F172A] text-xs font-semibold border border-[#3B82F6]/20">
            <Send className="w-4 h-4" />
            <span>گالری و ارزیابی پروژه‌های هنرجویان</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">ارسال پروژه و دریافت بازخورد تخصصی</h1>
          <p className="text-xs sm:text-sm text-slate-400">
            طرح‌های وکتور، کاراکترهای دوبعدی یا سه‌بعدی خود را آپلود کنید تاات اساتید کاراکترینو به آن نمره و بازخورد حرفه‌ای بدهند.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Submission Form */}
          <div className="lg:col-span-1">
            <div className="rounded-3xl bg-[#0F172A] border border-[#0F172A] p-6 shadow-xl sticky top-24 space-y-6">
              <h2 className="text-sm font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#3B82F6]" />
                <span>ارسال پروژه جدید</span>
              </h2>

              {!currentUser && (
                <div className="p-3.5 rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-xs text-[#0F172A] space-y-2">
                  <p>برای ارسال پروژه ابتدا باید وارد حساب کاربری خود شوید.</p>
                  <button
                    onClick={onOpenAuth}
                    className="w-full py-2 rounded-xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white font-bold text-xs transition shadow"
                  >
                    ورود / ثبت‌نام در کاراکترینو
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-xs text-[#0F172A] flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
                {success && (
                  <div className="p-3 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-xs text-[#0F172A] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{success}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="project-title" className="block text-xs font-semibold text-slate-300 mb-1.5">عنوان پروژه</label>
                  <input
                    id="project-title"
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="مثلاً: کاراکتر جنگجوی سایبرپانک"
                    className="w-full p-3.5 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6] transition"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="project-course-select" className="block text-xs font-semibold text-slate-300 mb-1.5">دوره مربوطه</label>
                  <select
                    id="project-course-select"
                    value={courseTitle}
                    onChange={e => setCourseTitle(e.target.value)}
                    className="w-full p-3.5 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6] transition"
                  >
                    <option value="طراحی کاراکتر فانتزی دوبعدی">طراحی کاراکتر فانتزی دوبعدی</option>
                    <option value="انیمیشن‌سازی اسکلتی در ایلاستریتور">انیمیشن‌سازی اسکلتی در ایلاستریتور</option>
                    <option value="طراحی کاراکتر بازی‌های ویدیویی">طراحی کاراکتر بازی‌های ویدیویی</option>
                    <option value="هوش مصنوعی در طراحی مفهومی">هوش مصنوعی در طراحی مفهومی</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">تصویر کاراکتر (URL یا انتخاب نمونه)</label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={e => {
                      setImageUrl(e.target.value);
                      setSelectedImagePreset('');
                    }}
                    placeholder="https:///__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg"
                    className="w-full p-3.5 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6] transition mb-2"
                    required
                  />
                  <div className="grid grid-cols-3 gap-1.5">
                    {presetImages.map(img => (
                      <button
                        key={img.label}
                        type="button"
                        onClick={() => {
                          setImageUrl(img.url);
                          setSelectedImagePreset(img.label);
                        }}
                        className={`p-2 rounded-xl text-[10px] font-medium border text-center transition truncate ${selectedImagePreset === img.label ? 'bg-[#3B82F6] text-white border-[#3B82F6]' : 'bg-[#0F172A] text-slate-400 border-[#0F172A] hover:text-white'}`}
                      >
                        {img.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="project-description-input" className="block text-xs font-semibold text-slate-300 mb-1.5">توضیحات و چالش‌ها (اختیاری)</label>
                  <textarea
                    id="project-description-input"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    rows={3}
                    placeholder="روند طراحی، ابزارهای استفاده شده..."
                    className="w-full p-3.5 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6] transition leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-2xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white text-xs font-bold transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>در حال ارسال...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>ارسال نهایی پروژه</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Projects Gallery & Status */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-[#3B82F6]" />
                <span>گالری پروژه‌های هنرجویان</span>
              </h2>
              <span className="text-xs text-slate-400">{projects.length} پروژه ارسالی</span>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-40 rounded-3xl bg-[#0F172A] animate-pulse border border-[#0F172A]" />
                ))}
              </div>
            ) : projects.length === 0 ? (
              <div className="rounded-3xl bg-[#0F172A] border border-[#0F172A] p-12 text-center space-y-4">
                <ImageIcon className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="text-base font-bold text-slate-300">هنوز پروژه‌ای ثبت نشده است</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  اولین نفری باشید که پروژه طراحی کاراکتر خود را ارسال می‌کند و بازخورد استودیویی دریافت می‌کند!
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-6">
                {projects.map((project: any) => (
                  <div 
                    key={project.id}
                    className="rounded-3xl bg-[#0F172A] border border-[#0F172A] overflow-hidden shadow-xl flex flex-col justify-between group hover:border-[#3B82F6]/40 transition"
                  >
                    <div>
                      <div className="relative h-48 overflow-hidden bg-[#0F172A]">
                        <img 
                          src={project.image_url || '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'} 
                          alt={project.student_name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute top-3 right-3">
                          {project.status === 'approved' ? (
                            <span className="px-3 py-1 rounded-full bg-[#3B82F6]/90 text-white text-[10px] font-bold shadow flex items-center gap-1 backdrop-blur">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>تایید شده</span>
                            </span>
                          ) : project.status === 'rejected' ? (
                            <span className="px-3 py-1 rounded-full bg-[#3B82F6]/90 text-white text-[10px] font-bold shadow flex items-center gap-1 backdrop-blur">
                              <XCircle className="w-3.5 h-3.5" />
                              <span>نیازمند بازبینی</span>
                            </span>
                          ) : (
                            <span className="px-3 py-1 rounded-full bg-[#3B82F6]/90 text-white text-[10px] font-bold shadow flex items-center gap-1 backdrop-blur">
                              <Clock className="w-3.5 h-3.5" />
                              <span>در صف بررسی</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span className="text-[#3B82F6] font-semibold">{project.course_title}</span>
                          <span>{project.student_name}</span>
                        </div>
                        <h3 className="text-sm font-bold text-white group-hover:text-[#3B82F6] transition">{project.title || 'طراحی کاراکتر وکتور'}</h3>
                        {project.description && (
                          <p className="text-xs text-slate-400 line-clamp-2">{project.description}</p>
                        )}
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="p-4 rounded-2xl bg-[#0F172A] border border-[#0F172A] space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
                          <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
                          <span>بازخورد استاد:</span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {project.feedback || 'پروژه شما توسط استاد در حال بررسی است...'}
                        </p>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
