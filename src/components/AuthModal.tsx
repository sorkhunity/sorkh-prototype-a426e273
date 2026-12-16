import React, { useState } from 'react';
import { X, Sparkles, LogIn, User, Shield, CheckCircle, AlertCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'login' | 'register' | 'admin' | 'profile' | 'needsProfile';
  currentUser: any;
  onSuccess: () => void;
}

export function AuthModal({ isOpen, onClose, initialTab = 'login', currentUser = {}, onSuccess }: AuthModalProps) {
  const [tab, setTab] = useState<'login' | 'register' | 'admin' | 'profile' | 'needsProfile'>(currentUser?.needsProfile ? 'needsProfile' : initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState(currentUser?.name || '');
  const [specialty, setSpecialty] = useState(currentUser?.profile?.specialty || 'طراحی دوبعدی و انیمیشن');
  const [goal, setGoal] = useState(currentUser?.profile?.goal || 'یادگیری ساخت کاراکتر برای بازی‌های ویدیویی');
  const [adminPass, setAdminPass] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      // Use built-in mock google login
      const res = await (window as any).auth?.loginWithGoogle?.();
      // If server returns needsProfile, switch to needsProfile tab
      if (res?.user?.needsProfile) {
        setTab('needsProfile');
        setName(res.user.name || '');
      } else {
        setSuccessMsg('با موفقیت با حساب گوگل وارد شدید!');
        setTimeout(() => {
          onSuccess?.();
          onClose?.();
        }, 800);
      }
    } catch (err: any) {
      setError(err?.message || 'خطا در ورود با گوگل. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await (window as any).auth?.login({ email, password });
      setSuccessMsg('خوش آمدید!');
      setTimeout(() => {
        onSuccess?.();
        onClose?.();
      }, 800);
    } catch (err: any) {
      setError(err?.message || 'ایمیل یا رمز عبور اشتباه است.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('لطفاً همه فیلدهای ضروری را پر کنید.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await (window as any).auth?.register({
        name,
        email,
        password,
        profile: { specialty, goal }
      });
      setSuccessMsg('حساب کاربری شما ساخته شد!');
      setTimeout(() => {
        onSuccess?.();
        onClose?.();
      }, 800);
    } catch (err: any) {
      setError(err?.message || 'خطا در ثبت‌نام. ممکن است ایمیل قبلاً ثبت شده باشد.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await (window as any).auth?.updateProfile({
        name,
        profile: { specialty, goal }
      });
      setSuccessMsg('اطلاعات پروفایل به‌روزرسانی شد.');
      setTimeout(() => {
        onSuccess?.();
        onClose?.();
      }, 800);
    } catch (err: any) {
      setError(err?.message || 'خطا در به‌روزرسانی پروفایل.');
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // Owner login via Sorkh account or email
      await (window as any).auth?.login({ email: email || 'owner@characterino.ir', password: adminPass });
      const me = await (window as any).auth?.me();
      if (me?.role === 'owner') {
        setSuccessMsg('احراز هویت مدیریت تایید شد.');
        setTimeout(() => {
          onSuccess?.();
          window.location.hash = '#/admin';
          onClose?.();
        }, 800);
      } else {
        setError('شما دسترسی مدیریت ندارید. این حساب مدیر کل نیست.');
      }
    } catch (err: any) {
      setError('دسترسی رد شد. لطفاً ایمیل مدیرکل را وارد نمایید.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await (window as any).auth?.logout();
      onSuccess?.();
      onClose?.();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto" onClick={onClose} role="dialog" aria-modal="true">
      <div className="relative w-full max-w-md rounded-2xl bg-[#0F172A] border border-[#0F172A] p-6 text-slate-100 shadow-2xl my-8" onClick={e => e.stopPropagation()}>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 start-4 text-slate-400 hover:text-white p-2 rounded-lg hover:bg-[#0F172A] transition"
          aria-label="بستن"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#3B82F6]/20 text-[#0F172A] mb-3 border border-[#3B82F6]/30">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold">کاراکترینو</h2>
          <p className="text-xs text-slate-400 mt-1">پلتفرم تخصصی طراحی کاراکتر با هوش مصنوعی</p>
        </div>

        {/* Tabs for Login / Register / Admin */}
        {tab !== 'profile' && tab !== 'needsProfile' && (
          <div className="flex rounded-xl bg-[#0F172A] p-1 mb-6 border border-[#0F172A] text-xs font-medium">
            <button
              type="button"
              onClick={() => { setTab('login'); setError(null); }}
              className={`flex-1 py-2.5 rounded-lg transition ${tab === 'login' ? 'bg-[#3B82F6] text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              ورود
            </button>
            <button
              type="button"
              onClick={() => { setTab('register'); setError(null); }}
              className={`flex-1 py-2.5 rounded-lg transition ${tab === 'register' ? 'bg-[#3B82F6] text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              ثبت‌نام
            </button>
            <button
              type="button"
              onClick={() => { setTab('admin'); setError(null); }}
              className={`flex-1 py-2.5 rounded-lg transition ${tab === 'admin' ? 'bg-[#0F172A] text-[#3B82F6] border border-[#3B82F6]/30' : 'text-slate-400 hover:text-white'}`}
            >
              پنل مدیریت
            </button>
          </div>
        )}

        {/* Error / Success feedback */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-[#0F172A]/60 border border-[#3B82F6]/30 text-[#F8FAFC] text-xs flex items-center gap-2" role="alert">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#3B82F6]" />
            <span>{error}</span>
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-[#0F172A]/60 border border-[#3B82F6]/30 text-[#F8FAFC] text-xs flex items-center gap-2" role="status">
            <CheckCircle className="w-4 h-4 shrink-0 text-[#3B82F6]" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* PROFILE TAB */}
        {tab === 'profile' && currentUser && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#0F172A] border border-[#0F172A]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#3B82F6]/30 border border-[#3B82F6]/40 flex items-center justify-center text-[#0F172A] font-bold text-lg">
                  {currentUser.name?.[0] || 'ک'}
                </div>
                <div>
                  <h3 className="font-bold text-sm">{currentUser.name}</h3>
                  <p className="text-xs text-slate-400">{currentUser.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] bg-[#3B82F6]/20 text-[#0F172A] border border-[#3B82F6]/30">
                    {currentUser.role === 'owner' ? 'مدیر کل سیستم' : 'هنرجوی پلتفرم'}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs border-t border-[#0F172A] pt-3">
                <div className="flex justify-between text-slate-400">
                  <span>وضعیت حساب:</span>
                  <span className="text-[#3B82F6] font-medium">فعال و تایید شده</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>پکیج فعال:</span>
                  <span className="text-[#3B82F6] font-medium">{currentUser.plan || 'نسخه پایه'}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>تاریخ عضویت:</span>
                  <span className="text-slate-200">{new Date(currentUser.created_at || Date.now()).toLocaleDateString('fa-IR')}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1" htmlFor="profile-name">نام نمایشی</label>
                <input
                  id="profile-name"
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1" htmlFor="profile-specialty">حوزه تخصصی مورد علاقه</label>
                <select
                  id="profile-specialty"
                  value={specialty}
                  onChange={e => setSpecialty(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                >
                  <option value="طراحی دوبعدی و انیمیشن">طراحی دوبعدی و انیمیشن</option>
                  <option value="مدل‌سازی سه بعدی و بازی‌سازی">مدل‌سازی سه بعدی و بازی‌سازی</option>
                  <option value="ایلاستریتور و کاراکتر استایل">ایلاستریتور و کاراکتر استایل</option>
                  <option value="هوش مصنوعی در هنر دیجیتال">هوش مصنوعی در هنر دیجیتال</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white text-xs font-semibold transition flex items-center justify-center gap-2 shadow-lg shadow-[#3B82F6]/20"
              >
                {loading ? 'در حال ذخیره...' : 'ذخیره تغییرات پروفایل'}
              </button>
            </form>

            <div className="pt-2 border-t border-[#0F172A] flex items-center justify-between">
              <button
                type="button"
                onClick={handleLogout}
                disabled={loading}
                className="px-4 py-2 rounded-xl bg-[#3B82F6]/10 hover:bg-[#3B82F6]/20 text-[#0F172A] text-xs font-medium transition border border-[#3B82F6]/20"
              >
                خروج از حساب کاربری
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-slate-700 text-slate-300 text-xs transition"
              >
                بستن
              </button>
            </div>
          </div>
        )}

        {/* NEEDS PROFILE STEP (Mandatory after Google Sign-in if new) */}
        {tab === 'needsProfile' && (
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="p-3 rounded-xl bg-[#0F172A]/40 border border-[#3B82F6]/30 text-xs text-[#F8FAFC]">
              <p className="font-semibold mb-1">تکمیل اطلاعات اولیه هنرجو</p>
              برای شخصی‌سازی دوره‌ها و مسیر یادگیری، لطفاً این دو فیلد را تکمیل کنید.
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1" htmlFor="np-name">نام کامل</label>
              <input
                id="np-name"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1" htmlFor="np-goal">هدف اصلی شما از یادگیری چیست؟</label>
              <input
                id="np-goal"
                type="text"
                value={goal}
                onChange={e => setGoal(e.target.value)}
                placeholder="مثلاً: ساخت کاراکتر برای بازی موبایلی یا انیمیشن کوتاه"
                className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white text-xs font-semibold transition flex items-center justify-center gap-2 shadow-lg shadow-[#3B82F6]/20"
            >
              {loading ? 'در حال ثبت...' : 'ورود به پلتفرم کاراکترینو'}
            </button>
          </form>
        )}

        {/* LOGIN TAB */}
        {tab === 'login' && (
          <div className="space-y-4">
            {/* GOOGLE SIGN-IN BUTTON (Mandatory per PRD) */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-[#0F172A] font-medium text-xs transition border border-[#3B82F6] shadow-sm"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
                <path fill="#F8FAFC" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                <path fill="#0F172A" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                <path fill="#3B82F6" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                <path fill="#F8FAFC" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
              </svg>
              <span>ورود با حساب گوگل</span>
            </button>

            <div className="flex items-center my-4">
              <div className="flex-grow border-t border-[#0F172A]"></div>
              <span className="px-3 text-[11px] text-slate-500 font-medium">یا</span>
              <div className="flex-grow border-t border-[#0F172A]"></div>
            </div>

            <form onSubmit={handleEmailLogin} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1" htmlFor="login-email">ایمیل</label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1" htmlFor="login-password">رمز عبور</label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white text-xs font-semibold transition flex items-center justify-center gap-2 shadow-lg shadow-[#3B82F6]/20"
              >
                {loading ? 'در حال ورود...' : 'ورود به حساب کاربری'}
              </button>
            </form>
          </div>
        )}

        {/* REGISTER TAB */}
        {tab === 'register' && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-[#0F172A] font-medium text-xs transition border border-[#3B82F6] shadow-sm"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
                <path fill="#F8FAFC" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                <path fill="#0F172A" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                <path fill="#3B82F6" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                <path fill="#F8FAFC" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
              </svg>
              <span>ثبت‌نام سریع با گوگل</span>
            </button>

            <div className="flex items-center my-4">
              <div className="flex-grow border-t border-[#0F172A]"></div>
              <span className="px-3 text-[11px] text-slate-500 font-medium">یا ثبت‌نام با ایمیل</span>
              <div className="flex-grow border-t border-[#0F172A]"></div>
            </div>

            <form onSubmit={handleRegister} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1" htmlFor="reg-name">نام و نام خانوادگی</label>
                <input
                  id="reg-name"
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="سارا احمدی"
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1" htmlFor="reg-email">ایمیل</label>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1" htmlFor="reg-password">رمز عبور</label>
                <input
                  id="reg-password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="حداقل ۶ کاراکتر"
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1" htmlFor="reg-specialty">تخصص مورد علاقه</label>
                <select
                  id="reg-specialty"
                  value={specialty}
                  onChange={e => setSpecialty(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                >
                  <option value="طراحی دوبعدی و انیمیشن">طراحی دوبعدی و انیمیشن</option>
                  <option value="مدل‌سازی سه بعدی و بازی‌سازی">مدل‌سازی سه بعدی و بازی‌سازی</option>
                  <option value="ایلاستریتور و کاراکتر استایل">ایلاستریتور و کاراکتر استایل</option>
                  <option value="هوش مصنوعی در هنر دیجیتال">هوش مصنوعی در هنر دیجیتال</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white text-xs font-semibold transition flex items-center justify-center gap-2 shadow-lg shadow-[#3B82F6]/20"
              >
                {loading ? 'در حال ثبت‌نام...' : 'ساخت حساب هنرجویی'}
              </button>
            </form>
          </div>
        )}

        {/* ADMIN TAB */}
        {tab === 'admin' && (
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-slate-300">
              <Shield className="w-5 h-5 text-[#3B82F6] mb-2" />
              <p className="font-semibold text-white mb-1">ورود به پنل مدیریت کل کاراکترینو</p>
              مختص اساتید و مدیران سیستم جهت مدیریت دوره‌ها و تایید پرداخت‌ها. (برای تست سریع، ایمیل مدیر را وارد کنید یا مستقیم با حساب ادمین وارد شوید).
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white hover:bg-slate-100 text-[#0F172A] font-medium text-xs transition border border-[#3B82F6]"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
                <path fill="#F8FAFC" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                <path fill="#0F172A" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                <path fill="#3B82F6" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                <path fill="#F8FAFC" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
              </svg>
              <span>ورود مدیریت با گوگل (Sorkh Owner)</span>
            </button>

            <div className="flex items-center my-3">
              <div className="flex-grow border-t border-[#0F172A]"></div>
              <span className="px-3 text-[11px] text-slate-500 font-medium">یا رمز مدیریت</span>
              <div className="flex-grow border-t border-[#0F172A]"></div>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1" htmlFor="admin-email">ایمیل مدیر</label>
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="owner@characterino.ir"
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1" htmlFor="admin-pass">رمز عبور مدیریت (در صورت نیاز خالی بگذارید)</label>
                <input
                  id="admin-pass"
                  type="password"
                  value={adminPass}
                  onChange={e => setAdminPass(e.target.value)}
                  placeholder="رمز عبور مدیر کل"
                  className="w-full px-3 py-2 rounded-xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#0F172A] hover:bg-slate-700 text-[#3B82F6] border border-[#3B82F6]/40 text-xs font-semibold transition flex items-center justify-center gap-2 shadow-lg"
              >
                {loading ? 'در حال بررسی...' : 'ورود مستقیم به پنل مدیریت'}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
