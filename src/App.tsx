import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Courses } from './pages/Courses';
import { CourseDetail } from './components/CourseDetail';
import { AiAssistant } from './components/AiAssistant';
import { SubmitProject } from './components/SubmitProject';
import { Pricing } from './components/Pricing';
import { Contact } from './components/Contact';
import { AdminPanel } from './components/AdminPanel';
import { AuthModal } from './components/AuthModal';
import { seedInitialData } from './data/seedData';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [loadingUser, setLoadingUser] = useState<boolean>(true);
  const [needsProfileModal, setNeedsProfileModal] = useState<boolean>(false);
  const [profileSpecialty, setProfileSpecialty] = useState<string>('');
  const [profileSaving, setProfileSaving] = useState<boolean>(false);
  const [profileError, setProfileError] = useState<string>('');

  // Parse hash route
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      if (hash.startsWith('courses/')) {
        const courseId = hash.split('/')[1];
        setSelectedCourseId(courseId);
        setCurrentRoute('course-detail');
      } else {
        setSelectedCourseId(null);
        setCurrentRoute(hash);
      }
    };

    // Initial check
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Seed data & load current auth user
  useEffect(() => {
    const initApp = async () => {
      try {
        await seedInitialData();
        const me = await auth.me();
        setCurrentUser(me.user);
      } catch (err) {
        console.error('Auth initialization error:', err);
      } finally {
        setLoadingUser(false);
      }
    };
    initApp();
  }, []);

  const refreshUser = async () => {
    try {
      const me = await auth.me();
      setCurrentUser(me.user);
    } catch (err) {
      console.error('Failed to refresh user:', err);
    }
  };

  const navigateTo = (route: string) => {
    window.location.hash = route;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loadingUser) {
    return (
      <div className="min-h-screen bg-[#0F172A] text-slate-100 flex items-center justify-center" dir="rtl">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#3B82F6] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-sm text-slate-400 font-medium">در حال بارگذاری استودیوی کاراکترینو...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col font-sans selection:bg-[#3B82F6] selection:text-white" dir="rtl">
      {/* Header */}
      <Header
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        setActiveTab={navigateTo}
        currentRoute={currentRoute}
        onNavigate={navigateTo}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentRoute === 'home' && (
          <Home onNavigate={navigateTo} onSelectCourse={(id) => navigateTo(`courses/${id}`)} currentUser={currentUser} onOpenAuth={() => setIsAuthOpen(true)} />
        )}
        {currentRoute === 'courses' && (
          <Courses onSelectCourse={(id) => navigateTo(`courses/${id}`)} currentUser={currentUser} />
        )}
        {currentRoute === 'course-detail' && selectedCourseId && (
          <CourseDetail courseId={selectedCourseId} currentUser={currentUser} onBack={() => navigateTo('courses')} onOpenAuth={() => setIsAuthOpen(true)} />
        )}
        {currentRoute === 'ai-assistant' && (
          <AiAssistant currentUser={currentUser} onOpenAuth={() => setIsAuthOpen(true)} />
        )}
        {currentRoute === 'projects' && (
          <SubmitProject currentUser={currentUser} onOpenAuth={() => setIsAuthOpen(true)} />
        )}
        {currentRoute === 'pricing' && (
          <Pricing currentUser={currentUser} onOpenAuth={() => setIsAuthOpen(true)} />
        )}
        {currentRoute === 'contact' && (
          <Contact />
        )}
        {!['home', 'courses', 'course-detail', 'ai-assistant', 'projects', 'pricing', 'contact'].includes(currentRoute) && (
          <Home onNavigate={navigateTo} onSelectCourse={(id) => navigateTo(`courses/${id}`)} currentUser={currentUser} onOpenAuth={() => setIsAuthOpen(true)} />
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={navigateTo} />

      {/* Auth Modal */}
      {isAuthOpen && (
        <AuthModal
          isOpen={isAuthOpen}
          currentUser={currentUser}
          onClose={() => setIsAuthOpen(false)}
          onSuccess={() => {
            refreshUser();
            setIsAuthOpen(false);
          }}
        />
      )}

      {/* Admin Panel Modal / Drawer */}
      {isAdminOpen && (
        <AdminPanel
          currentUser={currentUser}
          onClose={() => setIsAdminOpen(false)}
        />
      )}
    </div>
  );
}
