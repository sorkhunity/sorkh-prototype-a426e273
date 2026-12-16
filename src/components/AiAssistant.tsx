import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Wand2, Compass, Image as ImageIcon, Send, Bot, 
  User, CheckCircle, RefreshCw, Copy, Check 
} from 'lucide-react';

interface AiAssistantProps {
  currentUser: any;
}

export function AiAssistant({ currentUser }: AiAssistantProps) {
  const [promptInput, setPromptInput] = useState('');
  const [category, setCategory] = useState<'concept' | 'prompt' | 'feedback' | 'color'>('concept');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Load AI prompts history from db or local state
    db.query('ai_prompts', { order: { field: 'created_at', dir: 'desc' }, limit: 10 })
      .then(res => setHistory(res.rows))
      .catch(() => {});
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;

    setLoading(true);
    setResult(null);

    const taskDescription = `کاربر یک طراح کاراکتر و بازی‌ساز است. درخواست او در حوزه "${category === 'concept' ? 'ایده‌پردازی کاراکتر' : category === 'prompt' ? 'تولید پرامپت هوش مصنوعی' : category === 'feedback' ? 'بازخورد طراحی' : 'پالت رنگی'}" است. درخواست کاربر: "${promptInput}". لطفا به زبان فارسی و با لحنی حرفه‌ای، خلاقانه و تخصصی ایلاستریتور و انیمیشن پاسخ دهید.`;

    try {
      const aiResponse = await ai.generate(taskDescription);
      setResult(aiResponse);

      // Save prompt to db
      await db.insert('ai_prompts', {
        prompt: promptInput,
        category,
        response: aiResponse
      });

      // Refresh history
      const updated = await db.query('ai_prompts', { order: { field: 'created_at', dir: 'desc' }, limit: 10 });
      setHistory(updated.rows);
    } catch (err) {
      setResult('خطا در برقراری ارتباط با هوش مصنوعی کاراکترینو. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 py-10 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B82F6]/10 text-[#0F172A] text-xs font-semibold border border-[#3B82F6]/20">
            <Sparkles className="w-4 h-4" />
            <span>دستیار هوش مصنوعی کاراکترینو</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">ایده‌پرداز و طراح هوشمند کاراکتر</h1>
          <p className="text-xs sm:text-sm text-slate-400">
            با قدرت هوش مصنوعی پیشرفته، جزئیات لباس، شخصیت‌پردازی، پالت رنگی و پرامپت‌های ایلاستریتور و میدجورنی را خلق کنید.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Form & Output */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl bg-[#0F172A] border border-[#0F172A] p-6 sm:p-8 shadow-xl space-y-6">
              
              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">انتخاب حوزه دستیار</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => setCategory('concept')}
                      className={`p-3 rounded-2xl text-xs font-medium transition flex flex-col items-center gap-1.5 border ${category === 'concept' ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow' : 'bg-[#0F172A] text-slate-400 border-[#0F172A] hover:text-white'}`}
                    >
                      <Bot className="w-4 h-4" />
                      <span>شخصیت‌پردازی</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCategory('prompt')}
                      className={`p-3 rounded-2xl text-xs font-medium transition flex flex-col items-center gap-1.5 border ${category === 'prompt' ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow' : 'bg-[#0F172A] text-slate-400 border-[#0F172A] hover:text-white'}`}
                    >
                      <Wand2 className="w-4 h-4" />
                      <span>پرامپت ساز</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCategory('color')}
                      className={`p-3 rounded-2xl text-xs font-medium transition flex flex-col items-center gap-1.5 border ${category === 'color' ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow' : 'bg-[#0F172A] text-slate-400 border-[#0F172A] hover:text-white'}`}
                    >
                      <Compass className="w-4 h-4" />
                      <span>پالت رنگی</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCategory('feedback')}
                      className={`p-3 rounded-2xl text-xs font-medium transition flex flex-col items-center gap-1.5 border ${category === 'feedback' ? 'bg-[#3B82F6] text-white border-[#3B82F6] shadow' : 'bg-[#0F172A] text-slate-400 border-[#0F172A] hover:text-white'}`}
                    >
                      <ImageIcon className="w-4 h-4" />
                      <span>تحلیل طرح</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="ai-prompt-input" className="block text-xs font-semibold text-slate-300 mb-2">توصیف ایده یا سؤال شما</label>
                  <textarea
                    id="ai-prompt-input"
                    value={promptInput}
                    onChange={e => setPromptInput(e.target.value)}
                    rows={4}
                    placeholder="مثلاً: کاراکتر یک شوالیه سایبرپانک سایه با کلاه‌خود نئونی برای یک بازی اکشن دوبعدی..."
                    className="w-full p-4 rounded-2xl bg-[#0F172A] border border-[#0F172A] text-xs text-white focus:outline-none focus:border-[#3B82F6] transition leading-relaxed"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl bg-[#3B82F6] hover:bg-[#3B82F6] text-white text-xs font-bold transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>دستیار در حال خلق ایده...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>تولید محتوا با هوش مصنوعی</span>
                    </>
                  )}
                </button>
              </form>

              {/* Result Area */}
              {result && (
                <div className="mt-6 p-6 rounded-2xl bg-[#0F172A] border border-[#3B82F6]/30 space-y-4 animate-fade-in relative">
                  <div className="flex items-center justify-between border-b border-[#0F172A] pb-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#3B82F6]">
                      <Bot className="w-4 h-4" />
                      <span>پاسخ دستیار هوشمند کاراکترینو</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(result)}
                      className="px-3 py-1 rounded-lg bg-[#0F172A] hover:bg-[#0F172A] text-slate-300 text-[11px] transition flex items-center gap-1.5"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-[#3B82F6]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'کپی شد!' : 'کپی متن'}</span>
                    </button>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-wrap font-sans">
                    {result}
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* History Sidebar */}
          <div className="space-y-4">
            <div className="rounded-3xl bg-[#0F172A] border border-[#0F172A] p-6 space-y-4">
              <h2 className="text-sm font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#3B82F6]" />
                <span>ایده‌های اخیر شما</span>
              </h2>

              {history.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center">هنوز درخواستی ثبت نشده است.</p>
              ) : (
                <div className="space-y-3">
                  {history.map((item, idx) => (
                    <div 
                      key={item.id || idx}
                      onClick={() => {
                        setPromptInput(item.prompt);
                        setResult(item.response);
                        setCategory(item.category || 'concept');
                      }}
                      className="p-3.5 rounded-2xl bg-[#0F172A] border border-[#0F172A] hover:border-[#3B82F6]/50 transition cursor-pointer space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] px-2 py-0.5 rounded bg-[#3B82F6]/10 text-[#0F172A] font-medium">
                          {item.category === 'prompt' ? 'پرامپت' : item.category === 'color' ? 'رنگ' : 'ایده'}
                        </span>
                        <span className="text-[10px] text-slate-500">{new Date(item.created_at || Date.now()).toLocaleDateString('fa-IR')}</span>
                      </div>
                      <p className="text-xs text-slate-300 line-clamp-2">{item.prompt}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#0F172A]/30 to-[#0F172A] border border-[#3B82F6]/20 p-6 space-y-3">
              <h3 className="text-xs font-bold text-[#3B82F6]">راهنمای پرامپت‌نویسی حرفه‌ای</h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                برای کسب بهترین نتیجه در ایلاستریتور و ابزارهای سه‌بعدی، جزئیات نور، زاویه دوربین (چند زاویه‌ای) و سبک هنری (مثل Low Poly یا Vector Flat) را به پرامپت اضافه کنید.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
