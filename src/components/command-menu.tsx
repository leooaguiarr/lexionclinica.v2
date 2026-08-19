"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Users,
  CalendarDays,
  WalletCards,
  BarChart3,
  Settings,
  Plus,
  ArrowRight,
  X,
  Phone,
} from "lucide-react";
import { patients } from "@/lib/mock-data";
import { StatusBadge } from "./status-badge";

export function CommandMenu({
  open,
  onClose,
  onOpenAppointment,
}: {
  open: boolean;
  onClose: () => void;
  onOpenAppointment?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  // Keyboard shortcut listener (Ctrl+K or Cmd+K)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (open) {
          onClose();
        } else {
          // If parent passed open state, we notify or toggle
        }
      }
      if (e.key === "Escape" && open) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  // Reset query on open
  useEffect(() => {
    if (open) {
      setQuery("");
    }
  }, [open]);

  if (!open) return null;

  const filteredPatients = query.trim()
    ? patients.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.cpf.includes(query) ||
          p.phone.includes(query),
      )
    : patients.slice(0, 4);

  const navigation = [
    { label: "Ir para Agenda", href: "/agenda", icon: CalendarDays },
    { label: "Ir para Pacientes", href: "/pacientes", icon: Users },
    { label: "Ir para Financeiro", href: "/financeiro", icon: WalletCards },
    { label: "Ir para Relatórios", href: "/relatorios", icon: BarChart3 },
    { label: "Ir para Configurações", href: "/configuracoes", icon: Settings },
  ].filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()),
  );

  function handleSelectPatient(id: string) {
    onClose();
    router.push(`/pacientes/${id}`);
  }

  function handleNavigate(href: string) {
    onClose();
    router.push(href);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center border-b border-slate-100 px-4 py-3.5">
          <Search size={19} className="text-slate-400 mr-3 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar pacientes por nome, CPF ou telefone..."
            className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-slate-400 hover:text-slate-600 p-1 mr-1"
            >
              <X size={16} />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-500">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {/* Quick Actions */}
          {!query && (
            <div className="mb-2">
              <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Ações Rápidas
              </p>
              <button
                onClick={() => {
                  onClose();
                  onOpenAppointment?.();
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-teal-50 hover:text-teal-900 transition-colors"
              >
                <div className="grid h-7 w-7 place-items-center rounded-md bg-teal-100 text-teal-700">
                  <Plus size={15} />
                </div>
                <span className="font-medium flex-1">Novo Agendamento</span>
                <span className="text-xs text-slate-400">Atalho rápido</span>
              </button>
            </div>
          )}

          {/* Patients */}
          {filteredPatients.length > 0 && (
            <div className="mb-2">
              <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {query ? "Pacientes encontrados" : "Pacientes Recentes"}
              </p>
              {filteredPatients.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectPatient(p.id)}
                  className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-50 font-bold text-xs text-teal-800 border border-teal-100">
                      {p.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                    <div className="truncate">
                      <p className="font-medium text-slate-900 group-hover:text-teal-700 truncate">
                        {p.name}
                      </p>
                      <p className="flex items-center gap-2 text-xs text-slate-400">
                        <span>CPF: {p.cpf}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Phone size={10} /> {p.phone}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <StatusBadge status={p.status} />
                    <ArrowRight
                      size={15}
                      className="text-slate-300 group-hover:text-teal-600 transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Navigation */}
          {navigation.length > 0 && (
            <div>
              <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Navegação
              </p>
              {navigation.map((navItem) => (
                <button
                  key={navItem.href}
                  onClick={() => handleNavigate(navItem.href)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <navItem.icon size={16} className="text-slate-400" />
                  <span className="font-medium">{navItem.label}</span>
                </button>
              ))}
            </div>
          )}

          {filteredPatients.length === 0 && navigation.length === 0 && (
            <div className="py-12 text-center text-sm text-slate-400">
              Nenhum resultado encontrado para &quot;{query}&quot;
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>Dica: Use</span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
              Ctrl + K
            </kbd>
            <span>em qualquer tela</span>
          </div>
          <span>Lx Clínicas v0.1</span>
        </div>
      </div>
    </div>
  );
}
