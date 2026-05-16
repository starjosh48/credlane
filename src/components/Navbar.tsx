"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { getInitials } from "@/lib/utils";
import {
  Menu,
  X,
  ChevronDown,
  User,
  Settings,
  LogOut,
  BookOpen,
  Home,
  Sparkles,
} from "lucide-react";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useUser();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    router.push("/");
  };

  return (
    <nav className="glass sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href={isAuthenticated ? "/dashboard" : "/"} className="group flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white shadow-glow-sm transition-shadow group-hover:shadow-glow">
            C
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Cred<span className="gradient-text">Lane</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        {isAuthenticated && (
          <div className="hidden items-center gap-1 md:flex">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:bg-brand-50/60 hover:text-brand-700"
            >
              <Home size={15} />
              Home
            </Link>
            <Link
              href="/resources"
              className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-all hover:bg-brand-50/60 hover:text-brand-700"
            >
              <BookOpen size={15} />
              Resources
            </Link>
          </div>
        )}

        {/* Right section */}
        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/60 py-1.5 pl-1.5 pr-3 transition-all hover:border-brand-300/50 hover:bg-white hover:shadow-card"
              >
                {user.photo ? (
                  <img src={user.photo} alt="" className="h-7 w-7 rounded-full object-cover ring-2 ring-white" />
                ) : (
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-semibold text-white ring-2 ring-white">
                    {getInitials(user.firstName, user.lastName)}
                  </div>
                )}
                <span className="hidden text-sm font-medium text-slate-700 sm:inline">
                  {user.firstName}
                </span>
                <ChevronDown size={13} className={`text-slate-400 transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`} />
              </button>

              {profileOpen && (
                <div className="animate-scale-in absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 shadow-elevated backdrop-blur-xl">
                  <div className="border-b border-slate-100/80 px-4 pb-3 pt-3">
                    <p className="text-sm font-semibold text-slate-900">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>
                  {user.state === "job-ready" && (
                    <Link
                      href={`/profile/${user.id}`}
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 transition-colors hover:bg-brand-50/50 hover:text-brand-700"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50">
                        <User size={14} className="text-brand-600" />
                      </div>
                      Verified Profile
                    </Link>
                  )}
                  <Link
                    href="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100">
                      <Settings size={14} className="text-slate-500" />
                    </div>
                    Settings
                  </Link>
                  <div className="border-t border-slate-100/80">
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 transition-colors hover:bg-red-50/50"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50">
                        <LogOut size={14} className="text-red-500" />
                      </div>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className="btn-secondary"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="btn-primary flex items-center gap-1.5"
              >
                <Sparkles size={14} />
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 md:hidden"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="animate-slide-down border-t border-slate-200/60 bg-white/95 px-4 pb-4 pt-2 backdrop-blur-xl md:hidden">
          {isAuthenticated ? (
            <div className="space-y-1">
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50/60"
              >
                <Home size={16} /> Home
              </Link>
              <Link
                href="/resources"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50/60"
              >
                <BookOpen size={16} /> Resources
              </Link>
            </div>
          ) : (
            <div className="space-y-2 pt-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                onClick={() => setMobileOpen(false)}
                className="btn-primary block text-center"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
