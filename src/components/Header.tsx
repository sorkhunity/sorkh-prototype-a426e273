import React, { useState } from 'react';
import { Sparkles, User as UserIcon, Menu, X, Shield, BookOpen, GraduationCap, Bot, Upload, CreditCard, Phone, LogIn } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: any;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, currentUser = {}, onOpenAuth, onOpenProfile, onOpenAdmin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'خانه', icon: BookOpen },
    { id: 'courses', label: 'دوره‌های آموزشی', icon: GraduationCap },
    { id: 'ai', label: 'دستیار هوش مصنوعی', icon: Bot },
    { id: 'submit-project', label: 'ارسال پروژه', icon: Upload },
    { id: 'pricing', label: 'تعرفه‌ها و پکیج‌ها', icon: CreditCard },
    { id: 'contact', label: 'تماس و پشتیبانی', icon: Phone },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0F172A]/90 backdrop-blur-md border-b border-[#3B82F6]/20 text-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => { setActiveTab?.('home'); window.location.hash = '#/'; }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#3B82F6] to-[#3B82F6] flex items-center justify-center shadow-lg shadow-[#3B82F6]/30 group-hover:scale-105 transition-transform">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-black tracking-tight bg-gradient-to-r from-white via-[#F8FAFC] to-[#3B82F6] bg-clip-text text-transparent">
              کاراکترینو
            </span>
            <span className="block text-[10px] text-[#3B82F6] font-medium tracking-wider uppercase">
              Characterino AI Studio
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#0F172A]/60 p-1.5 rounded-2xl border border-white/5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab?.(item.id); window.location.hash = `#/${item.id}`; }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#3B82F6] text-white shadow-md shadow-[#3B82F6]/40'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#3B82F6]'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons (Admin & Auth / Profile) */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#0F172A]/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 transition-colors shadow-sm"
            title="پنل مدیریت پلتفرم"
          >
            <Shield className="w-4 h-4 text-[#3B82F6]" />
            <span>پنل مدیریت</span>
          </button>

          {currentUser ? (
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-[#3B82F6] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#0F172A] text-white shadow-lg shadow-[#3B82F6]/30 transition-all"
            >
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <UserIcon className="w-4 h-4 text-white" />
              </div>
              <span>{currentUser.name || 'پروفایل من'}</span>
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#3B82F6] hover:bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/30 transition-all hover:scale-[1.02]"
            >
              <LogIn className="w-4 h-4" />
              <span>ورود / ثبت‌نام</span>
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenAdmin}
            className="p-2 rounded-xl bg-[#0F172A]/80 border border-slate-700 text-slate-200"
            aria-label="پنل مدیریت"
          >
            <Shield className="w-5 h-5 text-[#3B82F6]" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-[#0F172A] text-slate-200 border border-slate-700"
            aria-label="منو"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0F172A] border-b border-[#3B82F6]/20 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-in slide-in-from-top duration-200">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab?.(item.id);
                  window.location.hash = `#/${item.id}`;
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5 text-[#3B82F6]" />
                {item.label}
              </button>
            );
          })}

          <div className="pt-4 border-t border-[#0F172A] flex flex-col gap-2">
            {currentUser ? (
              <button
                onClick={() => {
                  onOpenProfile?.();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#3B82F6] text-white font-bold"
              >
                <UserIcon className="w-5 h-5" />
                <span>پروفایل کاربری ({currentUser.name})</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth?.();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#3B82F6] text-white font-bold shadow-lg shadow-[#3B82F6]/20"
              >
                <LogIn className="w-5 h-5" />
                <span>ورود با گوگل / ثبت‌نام</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
