"use client";

import Link from "next/link";
import {
  X,
  Calendar,
  Clock,
  User,
  Phone,
  MessageCircle,
  FileText,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  UserCheck,
  Play,
  Stethoscope,
  Building2,
  ExternalLink,
} from "lucide-react";
import type { Appointment, Status } from "@/lib/mock-data";
import { StatusBadge } from "./status-badge";
import { brl } from "@/lib/utils";

export function AppointmentModal({
  appointment,
  open,
  onClose,
  onUpdateStatus,
}: {
  appointment: Appointment | null;
  open: boolean;
  onClose: () => void;
  onUpdateStatus: (id: number, newStatus: Status) => void;
}) {
  if (!open || !appointment) return null;

  const cleanPhone = appointment.phone
    ? appointment.phone.replace(/\D/g, "")
    : "35999999999";
  const whatsappUrl = `https://wa.me/55${cleanPhone}?text=${encodeURIComponent(
    `Olá ${appointment.patient}, confirmamos seu agendamento na Clínica Sorriso para o dia ${appointment.date} às ${appointment.start}.`,
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-100 text-teal-800">
              <Calendar size={17} />
            </span>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Detalhes do Agendamento
              </h2>
              <p className="text-xs text-slate-500">
                ID #{appointment.id} • {appointment.type}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Patient Card */}
          <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-teal-600 font-bold text-sm text-white shadow-xs">
                {appointment.patient
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 leading-tight">
                  {appointment.patient}
                </h3>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                  <Phone size={12} />
                  {appointment.phone || "(35) 99912-8432"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="button !p-2 !bg-emerald-50 !border-emerald-200 !text-emerald-700 hover:!bg-emerald-100"
                title="Conversar no WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
              {appointment.patientId && (
                <Link
                  href={`/pacientes/${appointment.patientId}`}
                  className="button !p-2 text-slate-600 hover:text-teal-700"
                  title="Abrir Prontuário"
                >
                  <ExternalLink size={16} />
                </Link>
              )}
            </div>
          </div>

          {/* Appointment Data Grid */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-slate-100 p-3 bg-white shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Clock size={13} className="text-teal-600" />
                Data & Horário
              </p>
              <p className="mt-1 font-bold text-slate-900">
                {appointment.date} às {appointment.start}
              </p>
              <p className="text-xs text-slate-500">
                Duração: {appointment.duration * 30} min ({appointment.duration}{" "}
                slots)
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 p-3 bg-white shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Stethoscope size={13} className="text-teal-600" />
                Profissional
              </p>
              <p className="mt-1 font-bold text-slate-900 truncate">
                {appointment.professional}
              </p>
              <p className="text-xs text-slate-500">Cirurgiã-Dentista</p>
            </div>

            <div className="rounded-xl border border-slate-100 p-3 bg-white shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <FileText size={13} className="text-teal-600" />
                Procedimento
              </p>
              <p className="mt-1 font-bold text-slate-900 truncate">
                {appointment.procedure}
              </p>
              <p className="text-xs text-slate-500">
                {appointment.insuranceName
                  ? `Convênio: ${appointment.insuranceName}`
                  : "Particular"}
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 p-3 bg-white shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <DollarSign size={13} className="text-teal-600" />
                Valor Previsto
              </p>
              <p className="mt-1 font-bold text-slate-900 tabular-nums">
                {brl(appointment.value || 180)}
              </p>
              <p className="text-xs text-emerald-600 font-medium">
                {appointment.type}
              </p>
            </div>
          </div>

          {/* Current Status & Action Bar */}
          <div className="rounded-xl border border-slate-200/90 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-700">
                Status Atual do Paciente
              </span>
              <StatusBadge status={appointment.status} />
            </div>

            <p className="text-[11px] text-slate-500 mb-3">
              Altere rapidamente o fluxo de recepção do paciente:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              <button
                onClick={() => onUpdateStatus(appointment.id, "Confirmado")}
                className={`button !py-1.5 !text-xs ${
                  appointment.status === "Confirmado"
                    ? "!bg-emerald-600 !text-white !border-emerald-600 font-bold"
                    : "!bg-white"
                }`}
              >
                <CheckCircle2 size={13} />
                Confirmado
              </button>

              <button
                onClick={() => onUpdateStatus(appointment.id, "Na recepção")}
                className={`button !py-1.5 !text-xs ${
                  appointment.status === "Na recepção"
                    ? "!bg-amber-600 !text-white !border-amber-600 font-bold"
                    : "!bg-white"
                }`}
              >
                <UserCheck size={13} />
                Na Sala
              </button>

              <button
                onClick={() => onUpdateStatus(appointment.id, "Em atendimento")}
                className={`button !py-1.5 !text-xs ${
                  appointment.status === "Em atendimento"
                    ? "!bg-teal-700 !text-white !border-teal-700 font-bold"
                    : "!bg-white"
                }`}
              >
                <Play size={13} />
                Atendendo
              </button>

              <button
                onClick={() => onUpdateStatus(appointment.id, "Atendido")}
                className={`button !py-1.5 !text-xs ${
                  appointment.status === "Atendido"
                    ? "!bg-blue-600 !text-white !border-blue-600 font-bold"
                    : "!bg-white"
                }`}
              >
                <CheckCircle2 size={13} />
                Concluído
              </button>
            </div>
          </div>

          {/* Notes if present */}
          {appointment.notes && (
            <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-3 text-xs text-slate-600">
              <p className="font-semibold text-slate-800 mb-1">Observações:</p>
              <p>{appointment.notes}</p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/80 px-6 py-3.5">
          <button
            onClick={() => onUpdateStatus(appointment.id, "Faltou")}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700"
          >
            Marcar como Falta / Desmarcou
          </button>

          <div className="flex items-center gap-2">
            <button className="button" onClick={onClose}>
              Fechar
            </button>
            {appointment.patientId && (
              <Link
                href={`/pacientes/${appointment.patientId}`}
                className="button button-primary"
              >
                Ver Prontuário Completo
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
