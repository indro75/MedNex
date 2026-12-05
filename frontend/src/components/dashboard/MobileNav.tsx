import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Stethoscope,
  MapPin,
  AlertCircle,
  Menu,
  X,
  LifeBuoy,
  FileText,
  Activity,
  Pill,
  History,
  Settings,
  PhoneCall,
  Home,
  LogOut
} from 'lucide-react';
import { useHealth } from '../../context/HealthContext';
import { useAuth } from '../../context/AuthContext';

export const MobileNav: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { t } = useHealth();
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setDrawerOpen(false);
    navigate('/');
  };

  const drawerItems = [
    { name: t('sideFirstAid'), path: '/dashboard/first-aid', icon: LifeBuoy },
    { name: t('sideReportAnalyzer'), path: '/dashboard/report-analyzer', icon: FileText },
    { name: t('sideFitnessTracker'), path: '/dashboard/fitness-tracker', icon: Activity },
    { name: t('sideMedicineChecker'), path: '/dashboard/medicine-checker', icon: Pill },
    { name: t('sideHealthHistory'), path: '/dashboard/health-history', icon: History },
    { name: t('sideSettings'), path: '/dashboard/settings', icon: Settings },
  ];

  return (
    <>
      {/* Bottom Sticky Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-lg">
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg text-[10px] font-medium transition ${
              isActive ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-900'
            }`
          }
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Home</span>
        </NavLink>

        <NavLink
          to="/dashboard/symptom-checker"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg text-[10px] font-medium transition ${
              isActive ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-900'
            }`
          }
        >
          <Stethoscope className="w-5 h-5" />
          <span>Symptoms</span>
        </NavLink>

        <NavLink
          to="/dashboard/emergency"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg text-[10px] font-bold transition text-red-600 ${
              isActive ? 'bg-red-50' : ''
            }`
          }
        >
          <div className="w-9 h-9 -mt-4 bg-red-600 text-white rounded-full flex items-center justify-center shadow-md border-2 border-white">
            <AlertCircle className="w-5 h-5" />
          </div>
          <span className="text-[10px]">999 SOS</span>
        </NavLink>

        <NavLink
          to="/dashboard/find-doctors"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg text-[10px] font-medium transition ${
              isActive ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-900'
            }`
          }
        >
          <MapPin className="w-5 h-5" />
          <span>Doctors</span>
        </NavLink>

        <button
          onClick={() => setDrawerOpen(true)}
          className="flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg text-[10px] font-medium text-slate-500 hover:text-slate-900 focus:outline-hidden"
        >
          <Menu className="w-5 h-5" />
          <span>More</span>
        </button>
      </nav>

      {/* Slide-over Drawer for Extra Services */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-50 md:hidden flex justify-end bg-slate-900/50 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-72 bg-white h-full p-5 flex flex-col justify-between shadow-2xl overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs">
                    <Activity className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <span className="font-bold text-slate-900 text-base">
                    Med<span className="text-blue-600">Nex</span> Services
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close Menu"
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 999 Call Card */}
              <div className="my-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-red-700">Khulna Emergency</p>
                  <p className="text-[11px] text-red-600">Ambulance &amp; Police: 999</p>
                </div>
                <a
                  href="tel:999"
                  aria-label="Call 999"
                  className="p-2 bg-red-600 text-white rounded-lg"
                >
                  <PhoneCall className="w-4 h-4" />
                </a>
              </div>

              <div className="space-y-1.5 mt-2">
                {drawerItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                          isActive
                            ? 'bg-blue-600 text-white'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <NavLink
                  to="/"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Main Site</span>
                </NavLink>
                {isAuthenticated && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-700 hover:bg-red-100"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Log Out</span>
                  </button>
                )}
              </div>
              <p className="text-center text-xs text-slate-400">
                MedNex Health • Bangladesh
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

