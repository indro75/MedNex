import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Activity, Menu, X, ShieldAlert, ArrowRight, User, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHealth } from '../../context/HealthContext';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { t } = useHealth();
  const location = useLocation();
  const navigate = useNavigate();

  const isCurrent = (path: string) => location.pathname === path && !location.hash;
  const isSectionActive = (hash: string) => location.pathname === '/' && location.hash === hash;

  const handleSectionNav = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', `/#${sectionId}`);
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:bg-blue-700 transition shrink-0">
              <Activity className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
            </div>
            <div className="whitespace-nowrap">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 flex items-center leading-tight">
                Med<span className="text-blue-600">Nex</span>
              </span>
              <span className="hidden lg:block text-[10px] font-semibold uppercase tracking-wider text-teal-600 -mt-0.5">
                {t('brandTagline')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-6">
            <Link
              to="/"
              className={`text-xs lg:text-sm font-medium whitespace-nowrap transition ${
                isCurrent('/') ? 'text-blue-600 font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('navHome')}
            </Link>
            <a
              href="/#features"
              onClick={(e) => handleSectionNav(e, 'features')}
              className={`text-xs lg:text-sm font-medium whitespace-nowrap transition ${
                isSectionActive('#features') ? 'text-blue-600 font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('navFeatures')}
            </a>
            <a
              href="/#how-it-works"
              onClick={(e) => handleSectionNav(e, 'how-it-works')}
              className={`text-xs lg:text-sm font-medium whitespace-nowrap transition ${
                isSectionActive('#how-it-works') ? 'text-blue-600 font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('navHowItWorks')}
            </a>
            <a
              href="/#business-model"
              onClick={(e) => handleSectionNav(e, 'business-model')}
              className={`text-xs lg:text-sm font-medium whitespace-nowrap transition ${
                isSectionActive('#business-model') ? 'text-blue-600 font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Impact &amp; Model
            </a>
            <a
              href="/#about-us"
              onClick={(e) => handleSectionNav(e, 'about-us')}
              className={`hidden lg:inline text-sm font-medium whitespace-nowrap transition ${
                isSectionActive('#about-us') ? 'text-blue-600 font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t('navAbout')}
            </a>
            <Link
              to="/dashboard/emergency"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-200 hover:bg-red-100 transition whitespace-nowrap shrink-0"
            >
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden lg:inline">999 Emergency</span>
              <span className="lg:hidden">999 SOS</span>
            </Link>
          </nav>

          {/* Desktop CTA & Auth */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
            {isAuthenticated ? (
              <div className="flex items-center gap-2 lg:gap-3">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 text-xs lg:text-sm font-medium text-slate-700 hover:text-blue-600 whitespace-nowrap"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                    {user?.name.charAt(0) || <User className="w-4 h-4" />}
                  </div>
                  <span className="hidden lg:inline max-w-[100px] truncate">{user?.name.split(' ')[0]}</span>
                </Link>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 px-3.5 lg:px-4 py-2 rounded-lg bg-blue-600 text-white text-xs lg:text-sm font-semibold hover:bg-blue-700 shadow-sm transition whitespace-nowrap shrink-0"
                >
                  <span>Dashboard</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2 lg:gap-3">
                <Link
                  to="/login"
                  className="text-xs lg:text-sm font-medium text-slate-700 hover:text-blue-600 px-2.5 lg:px-3 py-2 whitespace-nowrap shrink-0"
                >
                  {t('navLogin')}
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-1.5 px-3.5 lg:px-4 py-2 rounded-lg bg-blue-600 text-white text-xs lg:text-sm font-semibold hover:bg-blue-700 shadow-sm transition whitespace-nowrap shrink-0"
                >
                  <span>{t('navGetStarted')}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <Link
              to="/dashboard/emergency"
              className="p-2 text-red-600 bg-red-50 rounded-lg border border-red-200 hover:bg-red-100 transition"
              aria-label="Emergency 999"
            >
              <ShieldAlert className="w-5 h-5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-2 shadow-lg">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-800 hover:bg-slate-50"
          >
            {t('navHome')}
          </Link>
          <a
            href="/#features"
            onClick={(e) => handleSectionNav(e, 'features')}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-800 hover:bg-slate-50"
          >
            {t('navFeatures')}
          </a>
          <a
            href="/#how-it-works"
            onClick={(e) => handleSectionNav(e, 'how-it-works')}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-800 hover:bg-slate-50"
          >
            {t('navHowItWorks')}
          </a>
          <a
            href="/#business-model"
            onClick={(e) => handleSectionNav(e, 'business-model')}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-800 hover:bg-slate-50"
          >
            SDG 3 Impact &amp; Business Model
          </a>
          <a
            href="/#about-us"
            onClick={(e) => handleSectionNav(e, 'about-us')}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-800 hover:bg-slate-50"
          >
            {t('navAbout')}
          </a>
          <Link
            to="/dashboard/emergency"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-red-600 bg-red-50 border border-red-200"
          >
            Emergency 999 Ambulance
          </Link>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 px-4 rounded-lg bg-blue-600 text-white font-semibold"
                >
                  Go to Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50"
                >
                  <LogOut className="w-4 h-4" />
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 px-4 rounded-lg border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50"
                >
                  {t('navLogin')}
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 px-4 rounded-lg bg-blue-600 text-white font-semibold"
                >
                  {t('navGetStarted')}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

