import React from 'react';
import { 
  Sparkles, CheckCircle2, Shield, Zap, Crown, 
  ArrowLeft, Star, HelpCircle 
} from 'lucide-react';

interface PricingProps {
  currentUser: any;
  onOpenAuth: () => void;
}

export function Pricing({ currentUser, onOpenAuth }: PricingProps) {
  const [loadingPlan, setLoadingPlan] = React.useState<string | null>(null);
  const [successMessage, setSuccessMessage] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');

  const plans = [
    {
      id: 'bronze',
      name: 'پکیج برنزی (شروع یادگیری)',
      price: '۱,۰۰۰,۰۰۰',
      rawAmount: 1000000,
      period: 'دسترسی ۳ ماهه',
      description: 'مناسب برای علاقه‌مندان تازه‌کار که می‌خواهند پایه‌های ایلاستریتور و طراحی کاراکتر را بیاموزند.',
      icon: Shield,
      popular: false,
      features: [
        'دسترسی به ۳ دوره مقدماتی',
        'بیش از ۱۵ ساعت ویدیوی آموزشی',
        'دسترسی پایه به دستیار هوش مصنوعی',
        'ارسال ماهانه ۲ پروژه برای بازخورد',
        'گواهی پایان دوره رسمی'
      ]
    },
    {
      id: 'silver',
      name: 'پکیج نقره‌ای (حرفه‌ای)',
      price: '۲,۰۰۰,۰۰۰',
      rawAmount: 2000000,
      period: 'دسترسی ۶ ماهه',
      description: 'کامل‌ترین پکیج برای تسلط بر تکنیک‌های پیشرفته انیمیشن‌سازی و پورتفولیوه‌سازی.',
      icon: Zap,
      popular: true,
      features: [
        'دسترسی کامل به تمام دوره‌ها (مقدماتی و پیشرفته)',
        'بیش از ۴۰ ساعت ویدیوی آموزشی تخصصی',
        'دسترسی نامحدود به دستیار هوش مصنوعی پرامپت‌ساز',
        'ارسال نامحدود پروژه و بازخورد اختصاصی استاد',
        'فایل‌های وکتور آماده و لایه‌باز رایگان',
        'پشتیبانی اختصاصی در تلگرام و واتس‌اپ'
      ]
    },
    {
      id: 'gold',
      name: 'پکیج طلایی (استودیویی VIP)',
      price: '۲,۵۰۰,۰۰۰',
      rawAmount: 2500000,
      period: 'دسترسی یکساله + Mentorship',
      description: 'ویژه طراحانی که می‌خواهند به بازار کار استودیویی ورود کنند و پروژه واقعی بگیرند.',
      icon: Crown,
      popular: false,
      features: [
        'تمامی امکانات پکیج نقره‌ای',
        'جلسات مشاوره خصوصی (Mentorship) ماهانه',
        'معرفی مستقیم به استودیوهای بازی‌سازی همکار',
        'آموزش تخصصی کسب درآمد ارزی از طراحی کاراکتر',
        'گواهی بین‌المللی پایان دوره با هولوگرام'
      ]
    }
  ];

  const handlePurchase = async (plan: any) => {
    if (!currentUser) {
      onOpenAuth?.();
      return;
    }

    setLoadingPlan(plan.id);
    setErrorMsg('');
    setSuccessMessage('');

    try {
      await auth.purchasePlan({
        planId: plan.id,
        planName: plan.name,
        amount: plan.rawAmount,
        currency: 'IRT'
      });
      setSuccessMessage(`درخواست خرید ${plan.name} با موفقیت ثبت شد. پس از تایید مدیریت، اشتراک شما فعال خواهد شد.`);
    } catch (err: any) {
      setErrorMsg(err?.message || 'خطا در ثبت درخواست خرید. لطفا دوباره تلاش کنید.');
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 py-12 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B82F6]/10 text-[#0F172A] text-xs font-semibold border border-[#3B82F6]/20">
            <Sparkles className="w-4 h-4" />
            <span>سرمایه‌گذاری در آینده شغلی شما</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">تعرفه پلن‌های آموزشی کاراکترینو</h1>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            با مناسب‌ترین تعرفه، به جامع‌ترین آموزش‌های طراحی کاراکتر با هوش مصنوعی و ایلاستریتور دسترسی پیدا کنید و وارد بازار کار میلیونی شوید.
          </p>
        </div>

        {successMessage && (
          <div className="max-w-xl mx-auto p-4 rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#0F172A] text-xs text-center flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMsg && (
          <div className="max-w-xl mx-auto p-4 rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#0F172A] text-xs text-center">
            {errorMsg}
          </div>
        )}

        {/* Pricing Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {plans.map(plan => {
            const PlanIcon = plan.icon;
            return (
              <div 
                key={plan.id}
                className={`rounded-3xl bg-[#0F172A] border flex flex-col justify-between p-8 relative transition-all duration-300 hover:scale-[1.02] shadow-2xl ${plan.popular ? 'border-[#3B82F6] ring-2 ring-[#3B82F6]/20' : 'border-[#0F172A]'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#3B82F6] text-white text-xs font-bold shadow-lg flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>محبوب‌ترین پیشنهاد هنرجویان</span>
                  </div>
                )}

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#0F172A]">
                      <PlanIcon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#0F172A] text-slate-400 border border-[#0F172A]">
                      {plan.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{plan.description}</p>
                  </div>

                  <div className="flex items-baseline gap-1 pt-2 border-t border-[#0F172A]">
                    <span className="text-3xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-xs text-slate-400">تومان</span>
                  </div>

                  <div className="space-y-3 pt-2">
                    <p className="text-xs font-bold text-slate-300">امکانات پکیج:</p>
                    <ul className="space-y-2.5">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8">
                  <button
                    onClick={() => handlePurchase(plan)}
                    disabled={loadingPlan === plan.id}
                    className={`w-full py-4 rounded-2xl font-bold text-xs transition flex items-center justify-center gap-2 shadow-lg ${plan.popular ? 'bg-[#3B82F6] hover:bg-[#3B82F6] text-white shadow-[#3B82F6]/25' : 'bg-[#0F172A] hover:bg-slate-700 text-slate-200'}`}
                  >
                    {loadingPlan === plan.id ? (
                      <span>در حال ثبت درخواست...</span>
                    ) : (
                      <>
                        <span>ثبت درخواست خرید</span>
                        <ArrowLeft className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-slate-500 mt-2">ثبت درخواست فوری و بررسی توسط مدیریت</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQs */}
        <div className="rounded-3xl bg-[#0F172A] border border-[#0F172A] p-8 sm:p-12 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-white">سؤالات متداول خرید و اشتراک</h2>
            <p className="text-xs text-slate-400">پاسخ به پرسش‌های رایج هنرجویان درباره نحوه پرداخت و فعال‌سازی</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#0F172A] border border-[#0F172A] space-y-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#3B82F6]" />
                <span>روند تایید درخواست خرید چگونه است؟</span>
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                پس از کلیک روی ثبت درخواست، نام کاربری شما در پنل ادمین ثبت می‌شود. پس از واریز یا هماهنگی، مدیر سیستم پکیج شما را تایید کرده و دسترسی‌ها بلافاصله باز می‌شود.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#0F172A] border border-[#0F172A] space-y-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#3B82F6]" />
                <span>آیا ویدیوها قابل دانلود هستند؟</span>
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                بله، تمامی ویدیوهای آموزشی پس از فعال‌سازی اشتراک نقره‌ای یا طلایی از طریق پلیر اختصاصی قابل مشاهده و دانلود هستند.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
