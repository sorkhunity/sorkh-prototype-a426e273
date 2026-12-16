import React from 'react';
import { 
  Send, PhoneCall, Mail, MapPin, Sparkles, 
  Clock, CheckCircle2, MessageSquare, Headphones 
} from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = React.useState(false);
  const [sentSuccess, setSentSuccess] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('لطفا فیلدهای ضروری را پر کنید.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSentSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 py-12 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B82F6]/10 text-[#0F172A] text-xs font-semibold border border-[#3B82F6]/20">
            <Headphones className="w-4 h-4" />
            <span>پشتیبانی و ارتباط با کاراکترینو</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">ما در کنار مسیر هنری شما هستیم</h1>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            سوالات، پیشنهادات یا مشکلات خود را در زمینه دوره‌ها، هوش مصنوعی و ارسال پروژه‌ها با تیم کاراکترینو در میان بگذارید.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#0F172A] border border-[#0F172A] space-y-4">
              <div className="p-3 w-fit rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#0F172A]">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">پست الکترونیک</h3>
              <p className="text-xs text-slate-400">پاسخ‌گویی به سوالات آموزشی و پشتیبانی فنی در کمتر از ۲۴ ساعت</p>
              <span className="text-xs font-bold text-[#3B82F6] block" dir="ltr">support@characterino.ir</span>
            </div>

            <div className="p-6 rounded-3xl bg-[#0F172A] border border-[#0F172A] space-y-4">
              <div className="p-3 w-fit rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#0F172A]">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">ساعات پاسخ‌گویی</h3>
              <p className="text-xs text-slate-400">شنبه تا چهارشنبه: ۹ صبح الی ۱۸ عصر</p>
              <span className="text-xs font-semibold text-[#3B82F6] inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse" />
                <span>پشتیبانی آنلاین فعال</span>
              </span>
            </div>

            <div className="p-6 rounded-3xl bg-[#0F172A] border border-[#0F172A] space-y-4">
              <div className="p-3 w-fit rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#0F172A]">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">انجمن و تلگرام هنرجویان</h3>
              <p className="text-xs text-slate-400">برای گفتگوی زنده با اساتید و سایر هنرجویان به کانال تلگرام ما بپیوندید.</p>
              <span className="text-xs font-bold text-[#3B82F6] block" dir="ltr">@characterino_community</span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 rounded-3xl bg-[#0F172A] border border-[#0F172A] p-8 sm:p-10 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6">ارسال پیام مستقیم به پشتیبانی</h3>

            {sentSuccess ? (
              <div className="p-8 rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#3B82F6] mx-auto" />
                <h4 className="text-lg font-bold text-white">پیام شما با موفقیت ارسال شد!</h4>
                <p className="text-xs text-slate-400">تیم پشتیبانی کاراکترینو به زودی با شما تماس خواهد گرفت.</p>
                <button
                  onClick={() => setSentSuccess(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-bold hover:bg-slate-700 transition"
                >
                  ارسال پیام جدید
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-300">نام و نام خانوادگی</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="مثلا: سارا رضایی"
                      className="w-full px-4 py-3 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-white text-xs focus:outline-none focus:border-[#3B82F6] transition"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-300">ایمیل یا شماره تماس</label>
                    <input
                      type="text"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sara@example.com"
                      className="w-full px-4 py-3 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-white text-xs focus:outline-none focus:border-[#3B82F6] transition"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300">موضوع پیام</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="مثلا: مشکل در باز شدن ویدیوی درس ۳ دوره ایلاستریتور"
                    className="w-full px-4 py-3 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-white text-xs focus:outline-none focus:border-[#3B82F6] transition"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-300">متن پیام</label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="توضیحات کامل درخواست خود را بنویسید..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-white text-xs focus:outline-none focus:border-[#3B82F6] transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-2xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white font-bold text-xs shadow-lg shadow-[#3B82F6]/25 transition flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>در حال ارسال پیام...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>ارسال پیام به پشتیبانی</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
