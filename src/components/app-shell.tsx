"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  Menu,
  Settings,
  Users,
  WalletCards,
  BarChart3,
  X,
  Stethoscope,
  Search,
  Building2,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useState, useEffect } from "react";
import { CommandMenu } from "./command-menu";

const nav = [
  { href: "/agenda", label: "Agenda", icon: CalendarDays },
  { href: "/pacientes", label: "Pacientes", icon: Users },
  { href: "/financeiro", label: "Financeiro", icon: WalletCards },
  { href: "/relatorios", label: "Relatórios", icon: BarChart3 },
  { href: "/configuracoes", label: "Configurações", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    // Format date in PT-BR (e.g. Terça-feira, 21 de Julho)
    const now = new Date();
    const formatted = now.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    // Capitalize first letter
    setCurrentDate(formatted.charAt(0).toUpperCase() + formatted.slice(1));
  }, []);

  // Global Ctrl+K / Cmd+K listener to open Command Menu
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--background)] lg:pl-[248px]">
      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-slate-200/80 bg-white/95 backdrop-blur-md transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between px-5 border-b border-slate-100">
          <Link
            href="/agenda"
            className="flex items-center gap-3 font-bold text-slate-900 group"
          >
            <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-teal-600 to-teal-800 text-white shadow-md shadow-teal-700/20 group-hover:scale-105 transition-transform">
              <Stethoscope size={18} />
              <div className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 border-2 border-white" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-slate-900 block leading-tight">
                Lx Clínicas
              </span>
              <span className="text-[10px] font-medium text-teal-700 uppercase tracking-wider block">
                Gestão Médica
              </span>
            </div>
          </Link>
          <button
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Fechar menu"
          >
            <X size={19} />
          </button>
        </div>

        {/* Search Trigger Button in Sidebar */}
        <div className="px-3 pt-3">
          <button
            onClick={() => setCommandOpen(true)}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-xs text-slate-500 hover:bg-slate-100 hover:border-slate-300 transition-all shadow-2xs"
          >
            <span className="flex items-center gap-2">
              <Search size={14} className="text-slate-400" />
              <span>Busca rápida...</span>
            </span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Main Navigation Links */}
        <nav className="flex-1 space-y-1.5 px-3 py-4">
          <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Menu Principal
          </p>
          {nav.map(({ href, label, icon: Icon }) => {
            const isActive = path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-teal-50/80 text-teal-800 shadow-2xs font-semibold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon
                  size={18}
                  className={`transition-colors ${
                    isActive
                      ? "text-teal-700"
                      : "text-slate-400 group-hover:text-slate-700"
                  }`}
                />
                <span className="flex-1">{label}</span>
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-600" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Clinic Card */}
        <div className="p-3 border-t border-slate-100">
          <div className="rounded-xl border border-slate-200/80 bg-gradient-to-b from-slate-50 to-slate-100/50 p-3 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="grid h-7 w-7 place-items-center rounded-lg bg-teal-100 text-teal-800 font-bold text-xs">
                  <Building2 size={15} />
                </div>
                <div className="truncate">
                  <p className="text-xs font-bold text-slate-800 truncate">
                    Clínica Sorriso
                  </p>
                  <p className="text-[10px] text-slate-500">Unidade Centro</p>
                </div>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/60 pt-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Online
              </span>
              <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 border border-slate-200 shadow-2xs">
                Admin
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <button
          className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-xs lg:hidden"
          aria-label="Fechar menu"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Header Top Bar */}
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/80 backdrop-blur-md px-4 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            className="button !p-2 lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu size={19} />
          </button>
          <div>
            <p className="text-xs font-semibold text-teal-800 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles size={12} className="text-teal-600" />
              Clínica Sorriso
            </p>
            <p className="text-xs text-slate-500 font-medium">{currentDate}</p>
          </div>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search Shortcut */}
          <button
            onClick={() => setCommandOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors shadow-2xs"
          >
            <Search size={14} className="text-slate-400" />
            <span>Buscar paciente ou ação</span>
            <kbd className="ml-1 rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              Ctrl K
            </kbd>
          </button>

          {/* Notifications */}
          <button
            className="button relative !p-2 rounded-xl border-slate-200 text-slate-600 hover:text-slate-900"
            aria-label="Notificações"
          >
            <Bell size={17} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>

          {/* User Profile Pill */}
          <button className="button !p-1.5 !pr-3 rounded-xl border-slate-200 hover:border-slate-300">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-teal-600 font-bold text-xs text-white shadow-2xs">
              MA
            </div>
            <div className="hidden text-left md:block">
              <span className="block text-xs font-semibold text-slate-800 leading-tight">
                Marina Alves
              </span>
              <span className="block text-[10px] text-slate-400 leading-none">
                Recepção & Admin
              </span>
            </div>
            <ChevronDown size={14} className="text-slate-400" />
          </button>
        </div>
      </header>

      {/* Main Content View */}
      <main className="p-4 lg:p-8 max-w-7xl mx-auto">{children}</main>

      {/* Global Command Menu */}
      <CommandMenu
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </div>
  );
}
