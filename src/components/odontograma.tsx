"use client";

import { useState } from "react";
import {
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Save,
  Trash2,
  Info,
  DollarSign,
  FileCheck,
} from "lucide-react";
import { brl } from "@/lib/utils";

export type ToothStatus =
  | "higido"
  | "carie"
  | "restaurado"
  | "canal"
  | "coroa"
  | "implante"
  | "ausente";

export interface ToothData {
  number: number;
  status: ToothStatus;
  procedure?: string;
  price?: number;
  notes?: string;
  dateUpdated?: string;
}

const TOOTH_STATUS_CONFIG: Record<
  ToothStatus,
  { label: string; bg: string; border: string; text: string; dot: string; defaultPrice: number }
> = {
  higido: {
    label: "Hígido",
    bg: "bg-slate-50",
    border: "border-slate-200",
    text: "text-slate-700",
    dot: "bg-slate-300",
    defaultPrice: 0,
  },
  carie: {
    label: "Cárie / A Tratar",
    bg: "bg-amber-50",
    border: "border-amber-400",
    text: "text-amber-900",
    dot: "bg-amber-500",
    defaultPrice: 280,
  },
  restaurado: {
    label: "Restaurado",
    bg: "bg-teal-50",
    border: "border-teal-400",
    text: "text-teal-900",
    dot: "bg-teal-600",
    defaultPrice: 250,
  },
  canal: {
    label: "Tratamento de Canal",
    bg: "bg-purple-50",
    border: "border-purple-400",
    text: "text-purple-900",
    dot: "bg-purple-600",
    defaultPrice: 850,
  },
  coroa: {
    label: "Prótese / Coroa",
    bg: "bg-orange-50",
    border: "border-orange-400",
    text: "text-orange-900",
    dot: "bg-orange-500",
    defaultPrice: 1200,
  },
  implante: {
    label: "Implante",
    bg: "bg-blue-50",
    border: "border-blue-400",
    text: "text-blue-900",
    dot: "bg-blue-600",
    defaultPrice: 1850,
  },
  ausente: {
    label: "Ausente / Extraído",
    bg: "bg-rose-50",
    border: "border-rose-300",
    text: "text-rose-800",
    dot: "bg-rose-500",
    defaultPrice: 0,
  },
};

// Padrão FDI Adulto
const UPPER_TEETH_RIGHT = [18, 17, 16, 15, 14, 13, 12, 11]; // Q1
const UPPER_TEETH_LEFT = [21, 22, 23, 24, 25, 26, 27, 28];  // Q2
const LOWER_TEETH_RIGHT = [48, 47, 46, 45, 44, 43, 42, 41]; // Q4
const LOWER_TEETH_LEFT = [31, 32, 33, 34, 35, 36, 37, 38];  // Q3

const INITIAL_TEETH_DATA: Record<number, ToothData> = {
  16: {
    number: 16,
    status: "carie",
    procedure: "Restauração em Resina Composta",
    price: 280,
    notes: "Cárie ocluso-mesial profunda detectada no exame clínico.",
    dateUpdated: "12/07/2026",
  },
  21: {
    number: 21,
    status: "restaurado",
    procedure: "Faceta em Resina Direta",
    price: 350,
    notes: "Fechamento de diastema estético.",
    dateUpdated: "10/05/2026",
  },
  36: {
    number: 36,
    status: "canal",
    procedure: "Endodontia Molar",
    price: 900,
    notes: "Tratamento endodôntico concluído com obturação hermética.",
    dateUpdated: "18/03/2026",
  },
  46: {
    number: 46,
    status: "implante",
    procedure: "Implante de Titânio Cone Morse",
    price: 1850,
    notes: "Osseointegração concluída, pronto para coroa definitiva.",
    dateUpdated: "15/01/2026",
  },
  18: {
    number: 18,
    status: "ausente",
    procedure: "Exodontia Simples",
    notes: "Extração prévia de terceiro molar.",
    dateUpdated: "20/02/2025",
  },
};

export function Odontograma({ patientName }: { patientName: string }) {
  const [teeth, setTeeth] = useState<Record<number, ToothData>>(INITIAL_TEETH_DATA);
  const [selectedToothNumber, setSelectedToothNumber] = useState<number>(16);

  // Form states for selected tooth
  const selectedTooth: ToothData = teeth[selectedToothNumber] || {
    number: selectedToothNumber,
    status: "higido",
    price: 0,
  };

  const [editStatus, setEditStatus] = useState<ToothStatus>(selectedTooth.status);
  const [editProcedure, setEditProcedure] = useState<string>(
    selectedTooth.procedure || "",
  );
  const [editPrice, setEditPrice] = useState<number>(selectedTooth.price || 0);
  const [editNotes, setEditNotes] = useState<string>(selectedTooth.notes || "");

  function handleSelectTooth(num: number) {
    setSelectedToothNumber(num);
    const t = teeth[num] || {
      number: num,
      status: "higido",
      price: 0,
      procedure: "",
      notes: "",
    };
    setEditStatus(t.status);
    setEditProcedure(t.procedure || "");
    setEditPrice(t.price || 0);
    setEditNotes(t.notes || "");
  }

  function handleStatusChange(newStatus: ToothStatus) {
    setEditStatus(newStatus);
    const config = TOOTH_STATUS_CONFIG[newStatus];
    if (newStatus !== "higido" && !editProcedure) {
      setEditProcedure(config.label);
    }
    if (config.defaultPrice > 0 && editPrice === 0) {
      setEditPrice(config.defaultPrice);
    }
  }

  function handleSaveTooth() {
    setTeeth((prev) => ({
      ...prev,
      [selectedToothNumber]: {
        number: selectedToothNumber,
        status: editStatus,
        procedure: editProcedure,
        price: editPrice,
        notes: editNotes,
        dateUpdated: "Hoje",
      },
    }));
  }

  function handleResetTooth() {
    setTeeth((prev) => {
      const updated = { ...prev };
      delete updated[selectedToothNumber];
      return updated;
    });
    setEditStatus("higido");
    setEditProcedure("");
    setEditPrice(0);
    setEditNotes("");
  }

  // Budget calculations
  const treatmentsList = Object.values(teeth).filter(
    (t) => t.status !== "higido" && t.status !== "ausente",
  );
  const totalBudget = treatmentsList.reduce((acc, t) => acc + (t.price || 0), 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-5">
      {/* Left Column: Interactive Dental Arch */}
      <div className="space-y-4">
        {/* Dental Arch Panel */}
        <section className="panel p-5 bg-white shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span>Odontograma Anatômico (FDI)</span>
                <span className="rounded bg-teal-100 px-2 py-0.5 text-[11px] font-bold text-teal-800">
                  Adulto (32 dentes)
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Selecione qualquer dente para diagnosticar ou planejar procedimento
              </p>
            </div>

            {/* Quick Status Legend */}
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {(
                [
                  "higido",
                  "carie",
                  "restaurado",
                  "canal",
                  "implante",
                  "coroa",
                  "ausente",
                ] as ToothStatus[]
              ).map((st) => {
                const conf = TOOTH_STATUS_CONFIG[st];
                return (
                  <span
                    key={st}
                    className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2 py-0.5 border border-slate-200 text-slate-700"
                  >
                    <span className={`h-2 w-2 rounded-full ${conf.dot}`} />
                    <span>{conf.label}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Arch Container */}
          <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-50/60 to-white p-4">
            {/* ARCADA SUPERIOR (MAXILA) */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                <span>Direita (Q1)</span>
                <span className="text-teal-800 font-semibold">
                  Arcada Superior (Maxila)
                </span>
                <span>Esquerda (Q2)</span>
              </div>

              <div className="flex items-center justify-center gap-1 sm:gap-2">
                {/* Quadrante 1 */}
                <div className="flex gap-1">
                  {UPPER_TEETH_RIGHT.map((num) => {
                    const tooth = teeth[num];
                    const status: ToothStatus = tooth ? tooth.status : "higido";
                    const conf = TOOTH_STATUS_CONFIG[status];
                    const isSelected = selectedToothNumber === num;

                    return (
                      <button
                        key={num}
                        onClick={() => handleSelectTooth(num)}
                        className={`group relative flex flex-col items-center rounded-xl p-1.5 sm:p-2 transition-all duration-150 border ${
                          isSelected
                            ? "ring-2 ring-teal-600 border-teal-600 bg-teal-50/90 shadow-md scale-105"
                            : `${conf.bg} ${conf.border} hover:scale-105 hover:shadow-xs`
                        }`}
                        title={`Dente ${num}: ${conf.label}`}
                      >
                        {/* Tooth Icon Graphic */}
                        <div className="relative grid h-7 w-6 sm:h-9 sm:w-8 place-items-center">
                          <svg
                            viewBox="0 0 24 28"
                            className="h-full w-full drop-shadow-2xs"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M4 8C4 4 7 2 12 2C17 2 20 4 20 8C20 12 18 16 16 26C14 26 13 20 12 20C11 20 10 26 8 26C6 16 4 12 4 8Z"
                              className={
                                status === "higido"
                                  ? "fill-slate-100 stroke-slate-400"
                                  : status === "carie"
                                    ? "fill-amber-200 stroke-amber-500"
                                    : status === "restaurado"
                                      ? "fill-teal-200 stroke-teal-600"
                                      : status === "canal"
                                        ? "fill-purple-200 stroke-purple-600"
                                        : status === "implante"
                                          ? "fill-blue-200 stroke-blue-600"
                                          : status === "coroa"
                                            ? "fill-orange-200 stroke-orange-500"
                                            : "fill-rose-100 stroke-rose-400 stroke-dasharray-2"
                              }
                              strokeWidth="1.5"
                            />
                            {status === "ausente" && (
                              <path
                                d="M6 6L18 22M18 6L6 22"
                                stroke="#e11d48"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            )}
                          </svg>
                        </div>
                        <span className="mt-1 font-mono text-[10px] sm:text-xs font-bold text-slate-700">
                          {num}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Center Arch Line */}
                <div className="h-12 w-px bg-slate-300 mx-1" />

                {/* Quadrante 2 */}
                <div className="flex gap-1">
                  {UPPER_TEETH_LEFT.map((num) => {
                    const tooth = teeth[num];
                    const status: ToothStatus = tooth ? tooth.status : "higido";
                    const conf = TOOTH_STATUS_CONFIG[status];
                    const isSelected = selectedToothNumber === num;

                    return (
                      <button
                        key={num}
                        onClick={() => handleSelectTooth(num)}
                        className={`group relative flex flex-col items-center rounded-xl p-1.5 sm:p-2 transition-all duration-150 border ${
                          isSelected
                            ? "ring-2 ring-teal-600 border-teal-600 bg-teal-50/90 shadow-md scale-105"
                            : `${conf.bg} ${conf.border} hover:scale-105 hover:shadow-xs`
                        }`}
                        title={`Dente ${num}: ${conf.label}`}
                      >
                        <div className="relative grid h-7 w-6 sm:h-9 sm:w-8 place-items-center">
                          <svg
                            viewBox="0 0 24 28"
                            className="h-full w-full drop-shadow-2xs"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M4 8C4 4 7 2 12 2C17 2 20 4 20 8C20 12 18 16 16 26C14 26 13 20 12 20C11 20 10 26 8 26C6 16 4 12 4 8Z"
                              className={
                                status === "higido"
                                  ? "fill-slate-100 stroke-slate-400"
                                  : status === "carie"
                                    ? "fill-amber-200 stroke-amber-500"
                                    : status === "restaurado"
                                      ? "fill-teal-200 stroke-teal-600"
                                      : status === "canal"
                                        ? "fill-purple-200 stroke-purple-600"
                                        : status === "implante"
                                          ? "fill-blue-200 stroke-blue-600"
                                          : status === "coroa"
                                            ? "fill-orange-200 stroke-orange-500"
                                            : "fill-rose-100 stroke-rose-400"
                              }
                              strokeWidth="1.5"
                            />
                            {status === "ausente" && (
                              <path
                                d="M6 6L18 22M18 6L6 22"
                                stroke="#e11d48"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            )}
                          </svg>
                        </div>
                        <span className="mt-1 font-mono text-[10px] sm:text-xs font-bold text-slate-700">
                          {num}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ARCADA INFERIOR (MANDÍBULA) */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                <span>Direita (Q4)</span>
                <span className="text-teal-800 font-semibold">
                  Arcada Inferior (Mandíbula)
                </span>
                <span>Esquerda (Q3)</span>
              </div>

              <div className="flex items-center justify-center gap-1 sm:gap-2">
                {/* Quadrante 4 */}
                <div className="flex gap-1">
                  {LOWER_TEETH_RIGHT.map((num) => {
                    const tooth = teeth[num];
                    const status: ToothStatus = tooth ? tooth.status : "higido";
                    const conf = TOOTH_STATUS_CONFIG[status];
                    const isSelected = selectedToothNumber === num;

                    return (
                      <button
                        key={num}
                        onClick={() => handleSelectTooth(num)}
                        className={`group relative flex flex-col items-center rounded-xl p-1.5 sm:p-2 transition-all duration-150 border ${
                          isSelected
                            ? "ring-2 ring-teal-600 border-teal-600 bg-teal-50/90 shadow-md scale-105"
                            : `${conf.bg} ${conf.border} hover:scale-105 hover:shadow-xs`
                        }`}
                        title={`Dente ${num}: ${conf.label}`}
                      >
                        <span className="mb-1 font-mono text-[10px] sm:text-xs font-bold text-slate-700">
                          {num}
                        </span>
                        <div className="relative grid h-7 w-6 sm:h-9 sm:w-8 place-items-center">
                          <svg
                            viewBox="0 0 24 28"
                            className="h-full w-full rotate-180 drop-shadow-2xs"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M4 8C4 4 7 2 12 2C17 2 20 4 20 8C20 12 18 16 16 26C14 26 13 20 12 20C11 20 10 26 8 26C6 16 4 12 4 8Z"
                              className={
                                status === "higido"
                                  ? "fill-slate-100 stroke-slate-400"
                                  : status === "carie"
                                    ? "fill-amber-200 stroke-amber-500"
                                    : status === "restaurado"
                                      ? "fill-teal-200 stroke-teal-600"
                                      : status === "canal"
                                        ? "fill-purple-200 stroke-purple-600"
                                        : status === "implante"
                                          ? "fill-blue-200 stroke-blue-600"
                                          : status === "coroa"
                                            ? "fill-orange-200 stroke-orange-500"
                                            : "fill-rose-100 stroke-rose-400"
                              }
                              strokeWidth="1.5"
                            />
                            {status === "ausente" && (
                              <path
                                d="M6 6L18 22M18 6L6 22"
                                stroke="#e11d48"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            )}
                          </svg>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Center Arch Line */}
                <div className="h-12 w-px bg-slate-300 mx-1" />

                {/* Quadrante 3 */}
                <div className="flex gap-1">
                  {LOWER_TEETH_LEFT.map((num) => {
                    const tooth = teeth[num];
                    const status: ToothStatus = tooth ? tooth.status : "higido";
                    const conf = TOOTH_STATUS_CONFIG[status];
                    const isSelected = selectedToothNumber === num;

                    return (
                      <button
                        key={num}
                        onClick={() => handleSelectTooth(num)}
                        className={`group relative flex flex-col items-center rounded-xl p-1.5 sm:p-2 transition-all duration-150 border ${
                          isSelected
                            ? "ring-2 ring-teal-600 border-teal-600 bg-teal-50/90 shadow-md scale-105"
                            : `${conf.bg} ${conf.border} hover:scale-105 hover:shadow-xs`
                        }`}
                        title={`Dente ${num}: ${conf.label}`}
                      >
                        <span className="mb-1 font-mono text-[10px] sm:text-xs font-bold text-slate-700">
                          {num}
                        </span>
                        <div className="relative grid h-7 w-6 sm:h-9 sm:w-8 place-items-center">
                          <svg
                            viewBox="0 0 24 28"
                            className="h-full w-full rotate-180 drop-shadow-2xs"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M4 8C4 4 7 2 12 2C17 2 20 4 20 8C20 12 18 16 16 26C14 26 13 20 12 20C11 20 10 26 8 26C6 16 4 12 4 8Z"
                              className={
                                status === "higido"
                                  ? "fill-slate-100 stroke-slate-400"
                                  : status === "carie"
                                    ? "fill-amber-200 stroke-amber-500"
                                    : status === "restaurado"
                                      ? "fill-teal-200 stroke-teal-600"
                                      : status === "canal"
                                        ? "fill-purple-200 stroke-purple-600"
                                        : status === "implante"
                                          ? "fill-blue-200 stroke-blue-600"
                                          : status === "coroa"
                                            ? "fill-orange-200 stroke-orange-500"
                                            : "fill-rose-100 stroke-rose-400"
                              }
                              strokeWidth="1.5"
                            />
                            {status === "ausente" && (
                              <path
                                d="M6 6L18 22M18 6L6 22"
                                stroke="#e11d48"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            )}
                          </svg>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Plan & Budget Summary Table */}
        <section className="panel p-5 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                Plano de Tratamento Odontológico
              </h3>
              <p className="text-xs text-slate-500">
                {treatmentsList.length} procedimentos registrados neste plano
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block">Total do Orçamento</span>
              <span className="text-lg font-bold text-teal-800 tabular-nums">
                {brl(totalBudget)}
              </span>
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Dente</th>
                  <th>Diagnóstico / Status</th>
                  <th>Procedimento</th>
                  <th>Valor</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {treatmentsList.map((t) => (
                  <tr key={t.number}>
                    <td className="font-bold font-mono">Dente {t.number}</td>
                    <td>
                      <span
                        className={`badge ${
                          t.status === "restaurado"
                            ? "badge-success"
                            : t.status === "carie"
                              ? "badge-warning"
                              : "badge-info"
                        }`}
                      >
                        {TOOTH_STATUS_CONFIG[t.status].label}
                      </span>
                    </td>
                    <td className="font-medium text-slate-800">
                      {t.procedure || "—"}
                    </td>
                    <td className="font-bold text-teal-800 tabular-nums">
                      {brl(t.price || 0)}
                    </td>
                    <td>
                      <button
                        onClick={() => handleSelectTooth(t.number)}
                        className="text-xs font-semibold text-teal-700 hover:underline"
                      >
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Right Column: Tooth Detail & Action Editor */}
      <section className="panel p-5 bg-white shadow-card flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-600 text-white font-bold text-base shadow-xs">
                {selectedToothNumber}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  Dente {selectedToothNumber}
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedToothNumber <= 18 && selectedToothNumber >= 11
                    ? "Quadrante 1 (Superior Direito)"
                    : selectedToothNumber <= 28 && selectedToothNumber >= 21
                      ? "Quadrante 2 (Superior Esquerdo)"
                      : selectedToothNumber <= 38 && selectedToothNumber >= 31
                        ? "Quadrante 3 (Inferior Esquerdo)"
                        : "Quadrante 4 (Inferior Direito)"}
                </p>
              </div>
            </div>

            {teeth[selectedToothNumber] && (
              <button
                onClick={handleResetTooth}
                className="text-rose-600 hover:text-rose-700 p-1 rounded hover:bg-rose-50"
                title="Limpar / Marcar como Hígido"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>

          <div className="space-y-4">
            {/* Status Selection */}
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">
                Condição Clínica / Diagnóstico
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    "higido",
                    "carie",
                    "restaurado",
                    "canal",
                    "coroa",
                    "implante",
                    "ausente",
                  ] as ToothStatus[]
                ).map((st) => {
                  const conf = TOOTH_STATUS_CONFIG[st];
                  const active = editStatus === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleStatusChange(st)}
                      className={`flex items-center gap-2 rounded-lg p-2 text-xs font-medium border transition-all text-left ${
                        active
                          ? "bg-teal-50 border-teal-600 text-teal-950 font-bold shadow-2xs"
                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span className={`h-2.5 w-2.5 rounded-full ${conf.dot}`} />
                      <span className="truncate">{conf.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Procedure Name */}
            <label className="label">
              Procedimento Planejado / Realizado
              <input
                className="input"
                placeholder="Ex: Restauração em Resina Composta"
                value={editProcedure}
                onChange={(e) => setEditProcedure(e.target.value)}
              />
            </label>

            {/* Price */}
            <label className="label">
              Valor do Procedimento (R$)
              <input
                type="number"
                className="input tabular-nums"
                value={editPrice}
                onChange={(e) => setEditPrice(Number(e.target.value))}
              />
            </label>

            {/* Notes */}
            <label className="label">
              Observações Clínicas do Dente
              <textarea
                className="input !h-24 py-2 resize-none"
                placeholder="Ex: Face oclusal e mesial acometidas, sem sintomatologia dolorosa."
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
              />
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div className="border-t border-slate-100 pt-4 mt-6">
          <button
            onClick={handleSaveTooth}
            className="button button-primary w-full py-2.5"
          >
            <Save size={16} />
            Salvar Diagnóstico no Dente {selectedToothNumber}
          </button>
        </div>
      </section>
    </div>
  );
}
