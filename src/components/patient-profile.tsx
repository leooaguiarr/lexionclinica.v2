"use client";

import { useState } from "react";
import {
  CalendarPlus,
  FileText,
  MessageCircle,
  Mail,
  Phone,
  AlertTriangle,
  HeartPulse,
  Sparkles,
  Image as ImageIcon,
  FileCheck2,
  ExternalLink,
  Download,
  Eye,
  Plus,
  Clock,
  Building2,
  Stethoscope,
} from "lucide-react";
import {
  patientAppointments,
  transactions,
  type Patient,
} from "@/lib/mock-data";
import { brl } from "@/lib/utils";
import { PageHeader } from "./page-header";
import { StatusBadge } from "./status-badge";
import { Odontograma } from "./odontograma";
import { ClinicalTimeline } from "./clinical-timeline";

const tabs = [
  "Resumo & Anamnese",
  "Odontograma",
  "Evolução Clínica",
  "Agendamentos",
  "Financeiro",
  "Documentos & Exames",
] as const;
type Tab = (typeof tabs)[number];

const MOCK_DOCUMENTS = [
  {
    id: "doc-1",
    title: "Radiografia Panorâmica Digital",
    category: "Radiologia",
    date: "10/05/2026",
    size: "4.2 MB",
    type: "image",
  },
  {
    id: "doc-2",
    title: "Termo de Consentimento - Ortodontia",
    category: "Jurídico / Assinado",
    date: "12/03/2024",
    size: "820 KB",
    type: "pdf",
  },
  {
    id: "doc-3",
    title: "Tomografia Cone Beam (Região 46)",
    category: "Tomografia",
    date: "15/01/2026",
    size: "18.5 MB",
    type: "image",
  },
  {
    id: "doc-4",
    title: "Fotos Intraorais Iniciais (Antes/Depois)",
    category: "Fotografia Clínica",
    date: "12/03/2024",
    size: "6.1 MB",
    type: "image",
  },
];

export function PatientProfile({ patient }: { patient: Patient }) {
  const [tab, setTab] = useState<Tab>("Resumo & Anamnese");
  const events = patientAppointments.filter((a) => a.patientId === patient.id);
  const finance = transactions.filter((t) =>
    t.description.includes(patient.name),
  );

  const cleanPhone = patient.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/55${cleanPhone}?text=${encodeURIComponent(
    `Olá ${patient.name}, tudo bem? Entramos em contato da Clínica Sorriso.`,
  )}`;

  return (
    <>
      {/* Patient Header Banner */}
      <div className="panel p-5 mb-5 bg-white border-slate-200/90 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 sm:h-16 sm:w-16 place-items-center rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 font-bold text-xl text-white shadow-md shadow-teal-700/20">
              {patient.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  {patient.name}
                </h1>
                <StatusBadge status={patient.status} />
                <span
                  className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                    patient.type === "Particular"
                      ? "bg-teal-50 text-teal-800 border border-teal-200"
                      : "bg-indigo-50 text-indigo-800 border border-indigo-200"
                  }`}
                >
                  {patient.type} {patient.insurance !== "—" && `• ${patient.insurance}`}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 flex items-center gap-2 flex-wrap">
                <span>CPF: {patient.cpf}</span>
                <span>•</span>
                <span>Paciente desde 12/03/2024</span>
                <span>•</span>
                <span className="font-semibold text-slate-700">
                  {patient.professional}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="button !bg-emerald-50 !border-emerald-200 !text-emerald-700 hover:!bg-emerald-100 font-semibold"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <button className="button button-primary font-semibold">
              <CalendarPlus size={16} />
              Novo Agendamento
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div
        role="tablist"
        className="mb-5 flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-2 rounded-xl shadow-2xs"
      >
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`px-4 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border-b-2 ${
              tab === t
                ? "border-teal-600 text-teal-800 bg-teal-50/50"
                : "border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* TAB 1: RESUMO & ANAMNESE */}
      {tab === "Resumo & Anamnese" && (
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-5">
            {/* Medical Alerts / Anamnese de Risco */}
            <section className="panel p-5 bg-gradient-to-r from-rose-50/50 via-white to-amber-50/40 border-rose-200/80 shadow-2xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                <h2 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                  <HeartPulse size={18} className="text-rose-600" />
                  <span>Alertas Médicos & Anamnese Clínica</span>
                </h2>
                <span className="text-[11px] font-bold text-rose-700 bg-rose-100/80 px-2 py-0.5 rounded-full border border-rose-200">
                  Atenção Clínica
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-rose-200 bg-white p-3 shadow-2xs">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
                    Alergias Medicamentosas
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-800">
                    Penicilina e Dipirona
                  </p>
                </div>

                <div className="rounded-xl border border-amber-200 bg-white p-3 shadow-2xs">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
                    Condição Sistêmica
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-800">
                    Hipertensão (Controlada)
                  </p>
                </div>

                <div className="rounded-xl border border-teal-200 bg-white p-3 shadow-2xs">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                    Anestésico Recomendado
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-800">
                    Articaína com Epinefrina 1:200k
                  </p>
                </div>
              </div>
            </section>

            {/* Personal Data */}
            <section className="panel p-5 bg-white shadow-card">
              <h2 className="font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
                Dados Cadastrais & Contato
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 text-sm">
                <div>
                  <p className="text-xs text-slate-400 font-medium">Nome completo</p>
                  <p className="mt-0.5 font-bold text-slate-800">{patient.name}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">CPF</p>
                  <p className="mt-0.5 font-mono font-semibold text-slate-800">
                    {patient.cpf}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Telefone / WhatsApp</p>
                  <p className="mt-0.5 flex items-center gap-2 text-slate-800 font-medium">
                    <Phone size={14} className="text-teal-600" />
                    {patient.phone}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">E-mail</p>
                  <p className="mt-0.5 flex items-center gap-2 text-slate-800 font-medium">
                    <Mail size={14} className="text-teal-600" />
                    paciente@email.com
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Convênio / Operadora</p>
                  <p className="mt-0.5 font-semibold text-slate-800">
                    {patient.insurance !== "—" ? patient.insurance : "Particular"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Dentista Responsável</p>
                  <p className="mt-0.5 font-bold text-teal-800">
                    {patient.professional}
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-5">
            {/* Next Appointment Card */}
            <section className="panel p-5 bg-white shadow-card">
              <h2 className="font-bold text-slate-900 border-b border-slate-100 pb-3 mb-3">
                Próxima Consulta
              </h2>
              {patient.next === "—" ? (
                <p className="text-sm text-slate-500 py-4 text-center">
                  Nenhuma consulta futura agendada.
                </p>
              ) : (
                <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4">
                  <p className="text-xs font-bold text-teal-800 uppercase tracking-wider">
                    Confirmada na Agenda
                  </p>
                  <p className="mt-1 text-xl font-bold text-teal-950">
                    {patient.next}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 font-medium">
                    Com {patient.professional}
                  </p>
                  <p className="mt-3 text-[11px] text-slate-500 border-t border-teal-200/60 pt-2 flex items-center gap-1.5">
                    <Building2 size={13} />
                    Clínica Sorriso — Unidade Centro (Consultório 01)
                  </p>
                </div>
              )}
            </section>

            {/* Quick Indicators */}
            <section className="panel p-5 bg-white shadow-card">
              <h2 className="font-bold text-slate-900 border-b border-slate-100 pb-3 mb-3">
                Histórico & Produção
              </h2>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                  <p className="text-xs text-slate-400">Consultas Feitas</p>
                  <p className="mt-1 text-lg font-bold text-slate-800">14</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
                  <p className="text-xs text-slate-400">Faltas</p>
                  <p className="mt-1 text-lg font-bold text-slate-800">1</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 border border-slate-100 col-span-2">
                  <p className="text-xs text-slate-400">Saldo Pendente</p>
                  <p
                    className={`mt-1 text-xl font-bold tabular-nums ${
                      patient.balance > 0 ? "text-rose-600" : "text-emerald-600"
                    }`}
                  >
                    {brl(patient.balance)}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* TAB 2: ODONTOGRAMA INTERATIVO */}
      {tab === "Odontograma" && <Odontograma patientName={patient.name} />}

      {/* TAB 3: EVOLUÇÃO CLÍNICA */}
      {tab === "Evolução Clínica" && (
        <ClinicalTimeline patientName={patient.name} />
      )}

      {/* TAB 4: AGENDAMENTOS */}
      {tab === "Agendamentos" && (
        <section className="panel bg-white shadow-card">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-slate-900 text-sm sm:text-base">
              Histórico de Agendamentos
            </h2>
            <button className="button button-primary !py-1.5 text-xs">
              <CalendarPlus size={14} />
              Novo Agendamento
            </button>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Horário</th>
                  <th>Procedimento</th>
                  <th>Profissional</th>
                  <th>Tipo</th>
                  <th>Valor</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {events.map((a) => (
                  <tr key={`${a.date}-${a.time}`}>
                    <td className="font-medium text-slate-800">{a.date}</td>
                    <td className="font-mono text-slate-600">{a.time}</td>
                    <td className="font-bold text-slate-900">{a.procedure}</td>
                    <td className="text-slate-700">{a.professional}</td>
                    <td>
                      <span className="badge">{a.type}</span>
                    </td>
                    <td className="font-bold text-slate-900 tabular-nums">
                      {brl(a.value)}
                    </td>
                    <td>
                      <StatusBadge status={a.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 5: FINANCEIRO */}
      {tab === "Financeiro" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
            <div className="panel p-4 bg-white shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Saldo Pendente
              </p>
              <p
                className={`mt-1 text-2xl font-bold tabular-nums ${
                  patient.balance ? "text-rose-600" : "text-emerald-600"
                }`}
              >
                {brl(patient.balance)}
              </p>
            </div>
            <div className="panel p-4 bg-white shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Total Pago em 2026
              </p>
              <p className="mt-1 text-2xl font-bold text-teal-800 tabular-nums">
                {brl(
                  finance
                    .filter((t) => t.status === "Pago")
                    .reduce((sum, t) => sum + t.amount, 0),
                )}
              </p>
            </div>
          </div>

          <section className="panel bg-white shadow-card">
            <div className="p-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-900 text-sm">
                Movimentações & Recibos Emitidos
              </h2>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Descrição</th>
                    <th>Forma</th>
                    <th>Valor</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {finance.map((t) => (
                    <tr key={t.description}>
                      <td>{t.date}</td>
                      <td className="font-bold text-slate-900">
                        {t.description}
                      </td>
                      <td>{t.method}</td>
                      <td className="font-bold text-emerald-700 tabular-nums">
                        {brl(t.amount)}
                      </td>
                      <td>
                        <StatusBadge status={t.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 6: DOCUMENTOS & EXAMES */}
      {tab === "Documentos & Exames" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-bold text-slate-900 text-base">
                Radiografias, Fotos & Documentos Assinados
              </h2>
              <p className="text-xs text-slate-500">
                Arquivos clínicos e termos digitais arquivados no prontuário
              </p>
            </div>
            <button className="button button-primary">
              <Plus size={16} />
              Enviar Novo Exame / Arquivo
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MOCK_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                className="panel p-4 bg-white border-slate-200/90 shadow-2xs hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
                      {doc.type === "image" ? (
                        <ImageIcon size={19} />
                      ) : (
                        <FileCheck2 size={19} />
                      )}
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      {doc.category}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm leading-snug">
                    {doc.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {doc.date} • {doc.size}
                  </p>
                </div>

                <div className="flex items-center gap-2 border-t border-slate-100 pt-3 mt-4">
                  <button className="button !py-1.5 !px-2.5 text-xs flex-1">
                    <Eye size={13} />
                    Visualizar
                  </button>
                  <button className="button !p-1.5 text-slate-500 hover:text-slate-800">
                    <Download size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
