
import { useState } from "react";

import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate
} from "react-router-dom";

import {
  Activity,
  ChevronRight,
  HeartPulse,
  Menu,
  ShieldCheck,
  X,
  FileDown,
  UserRound
} from "lucide-react";

// Import navigation items and helper function.
import { navItems, cx } from "../utils.js";

// Import authentication context.
import { useAuth } from "../context/AuthContext.jsx";

// Import reusable UI panel.
import { Panel } from "./UI.jsx";

// Map icon names to actual Lucide icons.
const iconMap = {
  LayoutDashboard: Activity,
  Stethoscope: HeartPulse,
  BrainCircuit: Activity,
  Pill: Activity,
  Microscope: Activity,
  ClipboardCheck: Activity,
  Waves: Activity
};

export default function Layout() {

  // Controls the mobile sidebar.
  const [mobileNav, setMobileNav] = useState(false);

  // Get current page location.
  const location = useLocation();

  // Get login information and logout function.
  const { user, logout } = useAuth();

  // Used to navigate between pages.
  const navigate = useNavigate();

  // Find the current active page.
  const current =
    navItems.find(n => n.path === location.pathname) || navItems[0];

  // Handle logout.
  function handleLogout() {
    logout();

    // Redirect user to login page.
    navigate("/login", { replace: true });
  }

  return (

    <div className="min-h-screen bg-[#f6f7fb]">

      {/* ================= HEADER ================= */}

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl">

        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Logo and application name */}
          <div className="flex items-center gap-3">

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileNav(v => !v)}
              className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Toggle navigation"
            >
              {mobileNav ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Application logo */}
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <HeartPulse size={25} />
            </div>

            {/* Application name */}
            <div>
              <p className="text-lg font-extrabold tracking-tight text-slate-900">
                ApexHealth <span className="text-indigo-600">AI</span>
              </p>

              <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
                AI-Powered Healthcare Platform
              </p>
            </div>

          </div>

          {/* Header right side */}
          <div className="flex items-center gap-3 sm:gap-4">

            {/* Demo status */}
            <span className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              Online
            </span>

            {/* Print button */}
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:px-4 sm:text-sm"
            >
              <FileDown size={16} />
              <span className="hidden sm:inline">Export / Print</span>
              <span className="sm:hidden">Print</span>
            </button>

            {/* Logged-in user name */}
            <div className="hidden items-center gap-2 sm:flex">

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                <UserRound size={18} />
              </div>

              <span className="max-w-[120px] truncate text-xs font-semibold text-slate-600">
                {user?.name || "User"}
              </span>

            </div>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="rounded-xl bg-red-500 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-red-600 sm:px-4 sm:text-sm"
            >
              Logout
            </button>

          </div>

        </div>

      </header>


      {/* ================= MAIN LAYOUT ================= */}

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:px-8">


        {/* ================= SIDEBAR ================= */}

        <aside className={cx(
          "lg:block",
          mobileNav ? "block" : "hidden"
        )}>

          <div className="sticky top-[96px] space-y-5">

            {/* Navigation menu */}
            <Panel className="p-3">

              <p className="px-3 pb-3 pt-2 text-[10px] font-extrabold uppercase tracking-[.18em] text-slate-400">
                Main menu
              </p>

              <nav className="space-y-1">

                {navItems.map(item => {

                  // Get the correct icon for each navigation item.
                  const Icon = iconMap[item.iconName] || Activity;

                  return (

                    <NavLink
                      key={item.id}
                      to={item.path}
                      end={item.path === "/"}
                      onClick={() => setMobileNav(false)}
                      className={({ isActive }) =>
                        cx(
                          "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition",
                          isActive
                            ? "bg-indigo-50 text-indigo-700"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        )
                      }
                    >

                      {({ isActive }) => (

                        <>
                          <Icon
                            size={18}
                            className={
                              isActive
                                ? "text-indigo-600"
                                : "text-slate-400"
                            }
                          />

                          <span>{item.label}</span>

                          {isActive && (
                            <ChevronRight
                              size={15}
                              className="ml-auto"
                            />
                          )}
                        </>

                      )}

                    </NavLink>

                  );

                })}

              </nav>

            </Panel>


            {/* Platform information card */}
            <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 p-5 text-white">

              <div className="flex items-center gap-2 text-indigo-200">

                <ShieldCheck size={16} />

                <span className="text-xs font-bold">
                  PLATFORM OVERVIEW
                </span>

              </div>

              <div className="mt-4 space-y-3 text-xs">

                <div className="rounded-xl border border-white/10 bg-white/5 p-3">

                  <p className="font-bold text-white">
                    AI-Powered Healthcare
                  </p>

                  <p className="mt-1 leading-5 text-indigo-200">
                    Intelligent · Reliable · Patient-Centered
                  </p>

                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-3">

                  <p className="font-bold text-white">
                    Integrated Health Tools
                  </p>

                  <p className="mt-1 leading-5 text-indigo-200">
                    Symptom Analysis · Drug Insights · Medical Image Review
                  </p>

                </div>

              </div>

              <p className="mt-4 border-t border-white/10 pt-3 text-[10px] leading-4 text-indigo-300">
                ApexHealth AI · Smarter Healthcare Solutions
              </p>

            </div>

          </div>

        </aside>


        {/* ================= PAGE CONTENT ================= */}

        <main className="min-w-0">

          {/* Page heading and welcome message */}
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

            <div>

              {/* Breadcrumb */}
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-400">

                <span>Workspace</span>

                <ChevronRight size={13} />

                <span className="text-indigo-600">
                  {current.label}
                </span>

              </div>

              {/* Dynamic user welcome message */}
              <p className="text-sm text-slate-500">
                Welcome, {user?.name || "User"} · You are logged in.
              </p>

            </div>

            {/* Environment status */}
            <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-500 sm:self-auto">

              <Activity size={15} />

              <span>Dashboard active</span>

            </div>

          </div>


          {/* Current page will appear here */}
          <Outlet />


          {/* ================= FOOTER ================= */}

          <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200 py-5 text-xs text-slate-400 sm:flex-row">

            <p>
              © 2026 ApexHealth AI · All Rights Reserved
            </p>

            <p className="flex items-center gap-1">

              <ShieldCheck size={13} />

              Secure authentication handled by backend

            </p>

          </footer>

        </main>

      </div>

    </div>

  );

}
