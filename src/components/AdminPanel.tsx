import React, { useState, useEffect } from 'react';
import { 
  Users, BookOpen, ShoppingBag, CheckCircle2, XCircle, Clock, 
  Trash2, Edit, Plus, Search, ShieldAlert, Award, FileText, Check 
} from 'lucide-react';

interface AdminPanelProps {
  currentUser: any;
}

export function AdminPanel({ currentUser = {} }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'users' | 'purchases' | 'projects' | 'courses'>('purchases');
  const [users, setUsers] = useState<any[]>([]);
  const [purchases, setPurchases] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Course modal or form state
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<any | null>(null);
  const [courseTitle, setCourseTitle] = useState('');
  const [courseCategory, setCourseCategory] = useState('انیمیشن دوبعدی');
  const [coursePrice, setCoursePrice] = useState('۱,۸۰۰,۰۰۰ تومان');
  const [courseLevel, setCourseLevel] = useState('متوسط');
  const [courseDesc, setCourseDesc] = useState('');

  const loadAdminData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [uList, pList, prList, cList] = await Promise.all([
        (window as any).auth?.listUsers?.(searchQuery) || [],
        (window as any).auth?.listPurchases?.() || [],
        db.query('projects', { order: { field: 'created_at', dir: 'desc' } }).then(r => r.rows).catch(() => []),
        db.query('courses', { order: { field: 'created_at', dir: 'desc' } }).then(r => r.rows).catch(() => [])
      ]);
      setUsers(uList);
      setPurchases(pList);
      setProjects(prList);
      setCourses(cList);
    } catch (err: any) {
      setError('خطا در دریافت اطلاعات ادمین.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, [searchQuery]);

  // Check if current user is owner
  if (currentUser?.role !== 'owner') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-2xl bg-[#0F172A] border border-[#0F172A] p-8 text-center text-slate-100 shadow-2xl">
          <ShieldAlert className="w-16 h-16 text-[#3B82F6] mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">دسترسی محدود به مدیر کل</h2>
          <p className="text-xs text-slate-400 mb-6">
            شما با حساب کاربری عادی وارد شده‌اید. برای دسترسی به پنل مدیریت کاراکترینو، لطفاً با حساب مدیریت وارد شوید.
          </p>
          <button
            onClick={() => {
              const loginBtn = document.getElementById('open-auth-admin');
              if (loginBtn) loginBtn.click();
              else window.location.hash = '#/home';
            }}
            className="w-full py-3 rounded-xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white font-medium text-xs transition"
          >
            ورود با حساب مدیریت
          </button>
        </div>
      </div>
    );
  }

  const handleReviewPurchase = async (purchaseId: string, status: 'approved' | 'rejected', note: string) => {
    try {
      await (window as any).auth?.reviewPurchase?.(purchaseId, status, note || 'بررسی و تایید شد توسط مدیر سیستم');
      setSuccessMessage('وضعیت خرید با موفقیت به‌روزرسانی شد.');
      setTimeout(() => setSuccessMessage(null), 3000);
      loadAdminData();
    } catch (err: any) {
      setError(err?.message || 'خطا در ثبت بررسی خرید.');
    }
  };

  const handleReviewProject = async (projId: string, status: string, feedback: string) => {
    try {
      await db.update('projects', projId, { status, feedback });
      setSuccessMessage('پروژه هنرجو بررسی و ثبت شد.');
      setTimeout(() => setSuccessMessage(null), 3000);
      loadAdminData();
    } catch (err: any) {
      setError('خطا در به‌روزرسانی پروژه.');
    }
  };

  const handleSaveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCourse) {
        await db.update('courses', editingCourse.id, {
          title: courseTitle,
          category: courseCategory,
          price: coursePrice,
          level: courseLevel,
          description: courseDesc
        });
        setSuccessMessage('دوره با موفقیت ویرایش شد.');
      } else {
        await db.insert('courses', {
          title: courseTitle,
          category: courseCategory,
          price: coursePrice,
          level: courseLevel,
          description: courseDesc,
          coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
          lessonsCount: 8,
          instructor: 'استاد ارشد کاراکترینو'
        });
        setSuccessMessage('دوره جدید با موفقیت ایجاد شد.');
      }
      setIsCourseModalOpen(false);
      setEditingCourse(null);
      setCourseTitle('');
      setCourseDesc('');
      loadAdminData();
    } catch (err) {
      setError('خطا در ذخیره دوره.');
    }
  };

  const handleDeleteCourse = async (courseId: string) => {
    if (!window.confirm('آیا از حذف این دوره اطمینان دارید؟')) return;
    try {
      await db.remove('courses', courseId);
      loadAdminData();
    } catch (err) {
      setError('خطا در حذف دوره.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 py-8 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#0F172A] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 text-[#0F172A] text-xs font-semibold mb-2 border border-[#3B82F6]/20">
              <span>مدیریت سیستم</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">پنل مدیریت کاراکترینو</h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">مدیریت کاربران، بررسی درخواست‌های خرید پکیج‌ها، داوری پروژه‌ها و دوره‌ها</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-slate-300">
              مدیر کل: <strong className="text-white">{currentUser.name}</strong>
            </span>
          </div>
        </div>

        {successMessage && (
          <div className="p-4 rounded-xl bg-[#0F172A]/60 border border-[#3B82F6]/30 text-[#F8FAFC] text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#3B82F6]" />
            <span>{successMessage}</span>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-[#0F172A]/60 border border-[#3B82F6]/30 text-[#F8FAFC] text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 text-[#3B82F6]" />
            <span>{error}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto gap-2 border-b border-[#0F172A] pb-2">
          <button
            onClick={() => setActiveTab('purchases')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition shrink-0 ${activeTab === 'purchases' ? 'bg-[#3B82F6] text-white shadow' : 'bg-[#0F172A] text-slate-400 hover:text-white border border-[#0F172A]'}`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>درخواست‌های خرید ({purchases.filter(p => p.status === 'pending').length} در انتظار)</span>
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition shrink-0 ${activeTab === 'projects' ? 'bg-[#3B82F6] text-white shadow' : 'bg-[#0F172A] text-slate-400 hover:text-white border border-[#0F172A]'}`}
          >
            <Award className="w-4 h-4" />
            <span>پروژه‌های هنرجویان ({projects.filter(p => p.status === 'pending').length} نیازمند داوری)</span>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition shrink-0 ${activeTab === 'users' ? 'bg-[#3B82F6] text-white shadow' : 'bg-[#0F172A] text-slate-400 hover:text-white border border-[#0F172A]'}`}
          >
            <Users className="w-4 h-4" />
            <span>هنرجویان و کاربران ({users.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition shrink-0 ${activeTab === 'courses' ? 'bg-[#3B82F6] text-white shadow' : 'bg-[#0F172A] text-slate-400 hover:text-white border border-[#0F172A]'}`}
          >
            <BookOpen className="w-4 h-4" />
            <span>مدیریت دوره‌ها ({courses.length})</span>
          </button>
        </div>

        {loading ? (
          <div className="text-center py-16 text-slate-500 text-xs animate-pulse">در حال بارگذاری اطلاعات پنل مدیریت...</div>
        ) : (
          <>
            {/* PURCHASES TAB */}
            {activeTab === 'purchases' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-base font-bold">بررسی درخواست‌های خرید پلن‌ها</h2>
                  <span className="text-xs text-slate-400">تعداد کل درخواست‌ها: {purchases.length}</span>
                </div>

                {purchases.length === 0 ? (
                  <div className="text-center py-12 bg-[#0F172A]/50 rounded-2xl border border-[#0F172A] text-slate-400 text-xs">
                    هیچ درخواست خریدی ثبت نشده است.
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {purchases.map(purchase => (
                      <div key={purchase.id} className="p-5 rounded-2xl bg-[#0F172A] border border-[#0F172A] flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span className="font-bold text-sm text-white">{purchase.planName || 'پکیج آموزشی'}</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${
                              purchase.status === 'approved' ? 'bg-[#3B82F6]/10 text-[#0F172A] border-[#3B82F6]/30' :
                              purchase.status === 'rejected' ? 'bg-[#3B82F6]/10 text-[#0F172A] border-[#3B82F6]/30' :
                              'bg-[#3B82F6]/10 text-[#0F172A] border-[#3B82F6]/30'
                            }`}>
                              {purchase.status === 'approved' ? 'تایید شده' : purchase.status === 'rejected' ? 'رد شده' : 'در انتظار تأیید'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400">
                            مبلغ: <strong className="text-slate-200">{purchase.amount?.toLocaleString()} {purchase.currency || 'تومان'}</strong> | تاریخ ثبت: {new Date(purchase.created_at || Date.now()).toLocaleDateString('fa-IR')}
                          </p>
                          {purchase.note && (
                            <p className="text-xs text-[#3B82F6] bg-[#0F172A]/30 p-2 rounded-lg border border-[#3B82F6]/20 mt-2">
                              یادداشت مدیر: {purchase.note}
                            </p>
                          )}
                        </div>

                        {purchase.status === 'pending' ? (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleReviewPurchase(purchase.id, 'approved', 'تایید پرداخت و فعال‌سازی پکیج توسط مدیر')}
                              className="px-4 py-2 rounded-xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white text-xs font-medium transition flex items-center gap-1 shadow"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>تایید و فعال‌سازی</span>
                            </button>
                            <button
                              onClick={() => {
                                const note = window.prompt('دلیل رد درخواست خرید را وارد کنید (حداقل ۱۰ کاراکتر):');
                                if (note && note.length >= 10) {
                                  handleReviewPurchase(purchase.id, 'rejected', note);
                                } else if (note) {
                                  alert('دلیل رد باید حداقل ۱۰ کاراکتر باشد.');
                                }
                              }}
                              className="px-4 py-2 rounded-xl bg-[#3B82F6]/20 hover:bg-[#3B82F6]/30 text-[#0F172A] text-xs font-medium transition border border-[#3B82F6]/30 flex items-center gap-1"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span>رد درخواست</span>
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-500">بررسی شده</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PROJECTS TAB */}
            {activeTab === 'projects' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-base font-bold">داوری و تایید پروژه‌های هنرجویان</h2>
                  <span className="text-xs text-slate-400">تعداد کل پروژه‌ها: {projects.length}</span>
                </div>

                {projects.length === 0 ? (
                  <div className="text-center py-12 bg-[#0F172A]/50 rounded-2xl border border-[#0F172A] text-slate-400 text-xs">
                    هنوز پروژه‌ای ارسال نشده است.
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {projects.map(proj => (
                      <div key={proj.id} className="p-5 rounded-2xl bg-[#0F172A] border border-[#0F172A] space-y-3 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-bold text-sm text-white">{proj.studentName}</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${
                              proj.status === 'approved' ? 'bg-[#3B82F6]/10 text-[#0F172A] border-[#3B82F6]/30' :
                              proj.status === 'needs_revision' ? 'bg-[#3B82F6]/10 text-[#0F172A] border-[#3B82F6]/30' :
                              'bg-[#3B82F6]/10 text-[#0F172A] border-[#3B82F6]/30'
                            }`}>
                              {proj.status === 'approved' ? 'تایید شده توسط استاد' : proj.status === 'needs_revision' ? 'نیازمند اصلاح' : 'در انتظار داوری'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mb-3">دوره: <span className="text-slate-200">{proj.courseTitle}</span></p>
                          
                          {proj.imageUrl && (
                            <div className="rounded-xl overflow-hidden h-36 bg-[#0F172A] mb-3 border border-[#0F172A]">
                              <img src={proj.imageUrl} alt={proj.studentName} className="w-full h-full object-cover" />
                            </div>
                          )}

                          {proj.feedback && (
                            <p className="text-xs text-[#3B82F6] bg-[#0F172A]/40 p-2.5 rounded-xl border border-[#3B82F6]/20">
                              <strong>بازخورد استاد:</strong> {proj.feedback}
                            </p>
                          )}
                        </div>

                        <div className="pt-3 border-t border-[#0F172A] flex items-center justify-between gap-2">
                          <button
                            onClick={() => {
                              const fb = window.prompt('بازخورد استاد برای این پروژه:', proj.feedback || 'کاراکتر بسیار خلاقانه طراحی شده است. عالی!');
                              if (fb !== null) handleReviewProject(proj.id, 'approved', fb);
                            }}
                            className="flex-1 py-2 rounded-xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white text-xs font-medium transition"
                          >
                            تایید نهایی
                          </button>
                          <button
                            onClick={() => {
                              const fb = window.prompt('نکات اصلاحی برای هنرجو:', proj.feedback || 'لطفاً نورپردازی و خطوط کانتور را بازبینی کنید.');
                              if (fb !== null) handleReviewProject(proj.id, 'needs_revision', fb);
                            }}
                            className="flex-1 py-2 rounded-xl bg-[#3B82F6]/20 hover:bg-[#3B82F6]/30 text-[#0F172A] text-xs font-medium transition border border-[#3B82F6]/30"
                          >
                            درخواست اصلاح
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* USERS TAB */}
            {activeTab === 'users' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <h2 className="text-base font-bold">مدیریت کاربران و هنرجویان</h2>
                  <div className="relative">
                    <Search className="absolute start-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="جستجوی کاربر بر اساس نام یا ایمیل..."
                      className="w-full sm:w-72 ps-9 pe-4 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-[#0F172A] bg-[#0F172A]">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-[#0F172A] text-slate-400 uppercase font-semibold border-b border-[#0F172A]">
                      <tr>
                        <th className="p-4">نام کاربر</th>
                        <th className="p-4">ایمیل</th>
                        <th className="p-4">نقش</th>
                        <th className="p-4">پکیج فعال</th>
                        <th className="p-4">تاریخ ثبت‌نام</th>
                        <th className="p-4">عملیات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0F172A]">
                      {users.map(u => (
                        <tr key={u.id} className="hover:bg-[#0F172A]/50 transition">
                          <td className="p-4 font-bold text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-[#3B82F6]/30 text-[#0F172A] flex items-center justify-center font-bold">
                              {u.name?.[0] || 'ک'}
                            </div>
                            <span>{u.name}</span>
                          </td>
                          <td className="p-4 text-slate-300">{u.email}</td>
                          <td className="p-4">
                            <span className={`px-2.5 py-0.5 rounded text-[10px] ${u.role === 'owner' ? 'bg-[#3B82F6]/20 text-[#0F172A] border border-[#3B82F6]/30' : 'bg-[#0F172A] text-slate-300'}`}>
                              {u.role === 'owner' ? 'مدیر کل' : 'هنرجو'}
                            </span>
                          </td>
                          <td className="p-4 text-[#3B82F6] font-medium">{u.plan || 'نسخه پایه'}</td>
                          <td className="p-4 text-slate-400">{new Date(u.created_at || Date.now()).toLocaleDateString('fa-IR')}</td>
                          <td className="p-4">
                            <button
                              onClick={async () => {
                                const newStatus = u.status === 'suspended' ? 'active' : 'suspended';
                                await (window as any).auth?.setUserStatus?.(u.id, newStatus);
                                loadAdminData();
                              }}
                              className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition ${
                                u.status === 'suspended' ? 'bg-[#3B82F6]/20 text-[#0F172A] border border-[#3B82F6]/30' : 'bg-[#3B82F6]/10 text-[#0F172A] border border-[#3B82F6]/20'
                              }`}
                            >
                              {u.status === 'suspended' ? 'فعال‌سازی' : 'تعلیق حساب'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* COURSES TAB */}
            {activeTab === 'courses' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-base font-bold">مدیریت دوره‌های آموزشی</h2>
                  <button
                    onClick={() => {
                      setEditingCourse(null);
                      setCourseTitle('');
                      setCourseDesc('');
                      setIsCourseModalOpen(true);
                    }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white text-xs font-semibold transition shadow"
                  >
                    <Plus className="w-4 h-4" />
                    <span>افزودن دوره جدید</span>
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {courses.map(course => (
                    <div key={course.id} className="rounded-2xl bg-[#0F172A] border border-[#0F172A] overflow-hidden flex flex-col justify-between">
                      <div className="h-36 relative">
                        <img src={course.coverImage || '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg'} alt={course.title} className="w-full h-full object-cover" />
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#0F172A]/80 backdrop-blur-md text-[10px] text-[#3B82F6] font-medium">
                          {course.category}
                        </div>
                      </div>
                      <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-sm text-white mb-1">{course.title}</h3>
                          <p className="text-xs text-slate-400 line-clamp-2">{course.description}</p>
                        </div>
                        <div className="pt-3 border-t border-[#0F172A] flex items-center justify-between text-xs">
                          <span className="text-[#3B82F6] font-bold">{course.price}</span>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => {
                                setEditingCourse(course);
                                setCourseTitle(course.title);
                                setCourseCategory(course.category);
                                setCoursePrice(course.price);
                                setCourseLevel(course.level);
                                setCourseDesc(course.description);
                                setIsCourseModalOpen(true);
                              }}
                              className="p-2 rounded-lg bg-[#0F172A] hover:bg-slate-700 text-slate-300 transition"
                              title="ویرایش دوره"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteCourse(course.id)}
                              className="p-2 rounded-lg bg-[#3B82F6]/10 hover:bg-[#3B82F6]/20 text-[#0F172A] transition"
                              title="حذف دوره"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Course Add/Edit Modal */}
        {isCourseModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="relative w-full max-w-lg rounded-2xl bg-[#0F172A] border border-[#0F172A] p-6 text-slate-100 shadow-2xl">
              <h3 className="text-lg font-bold mb-4">{editingCourse ? 'ویرایش دوره آموزشی' : 'افزودن دوره جدید'}</h3>
              
              <form onSubmit={handleSaveCourse} className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-300 mb-1" htmlFor="course-title">عنوان دوره</label>
                  <input
                    id="course-title"
                    type="text"
                    value={courseTitle}
                    onChange={e => setCourseTitle(e.target.value)}
                    placeholder="مثلاً: طراحی کاراکتر فانتزی برای بازی‌های ویدیویی"
                    className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-300 mb-1" htmlFor="course-cat">دسته‌بندی</label>
                    <select
                      id="course-cat"
                      value={courseCategory}
                      onChange={e => setCourseCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                    >
                      <option value="انیمیشن دوبعدی">انیمیشن دوبعدی</option>
                      <option value="مدل‌سازی سه بعدی">مدل‌سازی سه بعدی</option>
                      <option value="ایلاستریتور">ایلاستریتور</option>
                      <option value="هوش مصنوعی">هوش مصنوعی</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1" htmlFor="course-lvl">سطح دوره</label>
                    <select
                      id="course-lvl"
                      value={courseLevel}
                      onChange={e => setCourseLevel(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                    >
                      <option value="مبتدی">مبتدی</option>
                      <option value="متوسط">متوسط</option>
                      <option value="پیشرفته">پیشرفته</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1" htmlFor="course-pr">قیمت (تومان)</label>
                  <input
                    id="course-pr"
                    type="text"
                    value={coursePrice}
                    onChange={e => setCoursePrice(e.target.value)}
                    placeholder="۱,۸۰۰,۰۰۰ تومان"
                    className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1" htmlFor="course-desc">توضیحات کامل دوره</label>
                  <textarea
                    id="course-desc"
                    value={courseDesc}
                    onChange={e => setCourseDesc(e.target.value)}
                    rows={4}
                    placeholder="شرحی جامع درباره مباحث دوره..."
                    className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                    required
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCourseModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-slate-700 text-slate-300 text-xs transition"
                  >
                    انصراف
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white text-xs font-semibold transition shadow"
                  >
                    ذخیره دوره
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
