"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  X,
  Calendar,
  Clock,
  User,
  Stethoscope,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  professionals,
  professionalDetails,
  patients,
  type Appointment,
  type CareType,
} from "@/lib/mock-data";
import { addMinutes } from "@/lib/dates";

const PROCEDURES_PRESETS = [
  { name: "Avaliação Ortodôntica", durationMin: 30, price: 180 },
  { name: "Limpeza & Profilaxia", durationMin: 60, price: 220 },
  { name: "Restauração em Resina", durationMin: 60, price: 280 },
  { name: "Manutenção de Aparelho", durationMin: 30, price: 150 },
  { name: "Clareamento Dental", durationMin: 60, price: 750 },
  { name: "Extração / Cirurgia", durationMin: 60, price: 450 },
  { name: "Instalação de Implante", durationMin: 90, price: 1850 },
  { name: "Tratamento de Canal (Endo)", durationMin: 90, price: 900 },
];

const schema = z.object({
  patient: z.string().min(2, "Informe o nome do paciente"),
  phone: z.string().optional(),
  professional: z.string().min(1, "Selecione o profissional"),
  procedure: z.string().min(1, "Selecione o procedimento"),
  careType: z.enum(["Particular", "Convênio"]),
  insuranceName: z.string().optional(),
  date: z.string().min(1, "Informe a data"),
  start: z.string().min(1, "Informe o horário inicial"),
  end: z.string().min(1, "Informe o horário final"),
  value: z.number().min(0, "Informe um valor válido"),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function AppointmentDrawer({
  open,
  onClose,
  initialDate = "2026-07-21",
  initialTime = "09:00",
  initialProfessional = "Dra. Marina Lopes",
  onSaveAppointment,
}: {
  open: boolean;
  onClose: () => void;
  initialDate?: string;
  initialTime?: string;
  initialProfessional?: string;
  onSaveAppointment?: (data: any) => void;
}) {
  const [selectedPatientId, setSelectedPatientId] = useState<string>("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      careType: "Particular",
      date: initialDate,
      start: initialTime,
      end: addMinutes(initialTime, 60),
      value: 220,
      professional: initialProfessional,
      procedure: "Limpeza & Profilaxia",
    },
  });

  const careType = watch("careType");
  const startTime = watch("start");

  useEffect(() => {
    if (open) {
      reset({
        careType: "Particular",
        date: initialDate,
        start: initialTime,
        end: addMinutes(initialTime, 60),
        value: 220,
        patient: "",
        phone: "",
        professional:
          initialProfessional && initialProfessional !== "Todos os profissionais"
            ? initialProfessional
            : "Dra. Marina Lopes",
        procedure: "Limpeza & Profilaxia",
        notes: "",
      });
      setSelectedPatientId("");
    }
  }, [open, initialDate, initialTime, initialProfessional, reset]);

  function handleProcedureChange(procName: string) {
    setValue("procedure", procName);
    const preset = PROCEDURES_PRESETS.find((p) => p.name === procName);
    if (preset) {
      setValue("value", preset.price);
      if (startTime) {
        setValue("end", addMinutes(startTime, preset.durationMin));
      }
    }
  }

  function handleSelectExistingPatient(id: string) {
    const p = patients.find((item) => item.id === id);
    if (p) {
      setSelectedPatientId(p.id);
      setValue("patient", p.name);
      setValue("phone", p.phone);
      setValue("careType", p.type);
      if (p.insurance && p.insurance !== "—") {
        setValue("insuranceName", p.insurance);
      }
    }
  }

  function onSubmit(data: FormData) {
    // calculate duration in 30min slots
    const [h1, m1] = data.start.split(":").map(Number);
    const [h2, m2] = data.end.split(":").map(Number);
    const diffMin = h2 * 60 + m2 - (h1 * 60 + m1);
    const duration = Math.max(1, Math.round(diffMin / 30));

    const newAppt: Appointment = {
      id: Date.now(),
      date: data.date,
      start: data.start,
      duration,
      patient: data.patient,
      patientId: selectedPatientId || undefined,
      phone: data.phone,
      procedure: data.procedure,
      professional: data.professional,
      type: data.careType,
      insuranceName: data.insuranceName,
      value: data.value,
      status: "Agendado",
      notes: data.notes,
    };

    onSaveAppointment?.(newAppt);
    onClose();
  }

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-label="Fechar drawer"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[500px] flex-col bg-white shadow-2xl border-l border-slate-200 animate-in slide-in-from-right duration-200"
      >
        {/* Header */}
        <header className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-100 text-teal-800">
              <Calendar size={17} />
            </span>
            <div>
              <h2 id="drawer-title" className="text-base font-bold text-slate-900">
                Novo Agendamento
              </h2>
              <p className="text-xs text-slate-500">
                Preencha os detalhes da consulta na agenda
              </p>
            </div>
          </div>
          <button
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            onClick={onClose}
            aria-label="Fechar"
          >
            <X size={18} />
          </button>
        </header>

        {/* Form Body */}
        <form
          className="flex-1 overflow-y-auto p-6 space-y-4"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Patient Quick Selector */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Paciente
              </label>
              <select
                className="text-xs text-teal-700 font-medium bg-transparent border-0 cursor-pointer focus:outline-none"
                onChange={(e) => {
                  if (e.target.value) handleSelectExistingPatient(e.target.value);
                }}
                defaultValue=""
              >
                <option value="" disabled>
                  ⚡ Preencher com paciente cadastrado
                </option>
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.phone})
                  </option>
                ))}
              </select>
            </div>
            <input
              className="input"
              placeholder="Digite o nome completo do paciente"
              {...register("patient")}
            />
            {errors.patient && (
              <span className="mt-1 text-xs text-rose-500 font-medium block">
                {errors.patient.message}
              </span>
            )}
          </div>

          {/* Telefone */}
          <label className="label">
            Telefone / WhatsApp
            <input
              className="input"
              placeholder="(35) 99999-9999"
              {...register("phone")}
            />
          </label>

          {/* Professional & Procedure */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="label">
              Profissional
              <select className="select" {...register("professional")}>
                {professionalDetails.map((p) => (
                  <option key={p.name} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="label">
              Procedimento
              <select
                className="select"
                {...register("procedure")}
                onChange={(e) => handleProcedureChange(e.target.value)}
              >
                {PROCEDURES_PRESETS.map((proc) => (
                  <option key={proc.name} value={proc.name}>
                    {proc.name} ({proc.durationMin}m)
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Care Type Selection */}
          <fieldset>
            <legend className="mb-2 text-xs font-semibold text-slate-700">
              Tipo de Atendimento
            </legend>
            <div className="grid grid-cols-2 gap-2">
              <label
                className={`button justify-center cursor-pointer transition-all ${
                  careType === "Particular"
                    ? "!border-teal-600 !bg-teal-50/80 !text-teal-900 font-bold shadow-2xs"
                    : "!bg-white"
                }`}
              >
                <input
                  type="radio"
                  value="Particular"
                  className="sr-only"
                  {...register("careType")}
                />
                Particular
              </label>

              <label
                className={`button justify-center cursor-pointer transition-all ${
                  careType === "Convênio"
                    ? "!border-indigo-600 !bg-indigo-50/80 !text-indigo-900 font-bold shadow-2xs"
                    : "!bg-white"
                }`}
              >
                <input
                  type="radio"
                  value="Convênio"
                  className="sr-only"
                  {...register("careType")}
                />
                Convênio
              </label>
            </div>
          </fieldset>

          {careType === "Convênio" && (
            <label className="label">
              Nome da Operadora / Convênio
              <select className="select" {...register("insuranceName")}>
                <option value="Unimed">Unimed</option>
                <option value="Bradesco Saúde">Bradesco Saúde</option>
                <option value="Amil Dental">Amil Dental</option>
                <option value="SulAmérica">SulAmérica Odonto</option>
              </select>
            </label>
          )}

          {/* Date and Time slots */}
          <div className="grid grid-cols-3 gap-3">
            <label className="label">
              Data
              <input type="date" className="input" {...register("date")} />
            </label>
            <label className="label">
              Início
              <input type="time" className="input" {...register("start")} />
            </label>
            <label className="label">
              Término
              <input type="time" className="input" {...register("end")} />
            </label>
          </div>

          {/* Financial Value */}
          <label className="label">
            Valor Previsto (R$)
            <input
              type="number"
              className="input tabular-nums"
              {...register("value", { valueAsNumber: true })}
            />
          </label>

          {/* Notes */}
          <label className="label">
            Observações da Recepção
            <textarea
              className="input !h-20 py-2 resize-none"
              placeholder="Ex: Primeira consulta, indicado por familiar, trazer raio-x..."
              {...register("notes")}
            />
          </label>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-5 mt-4">
            <button type="button" className="button" onClick={onClose}>
              Cancelar
            </button>
            <button className="button button-primary" type="submit">
              <CheckCircle2 size={16} />
              Confirmar Agendamento
            </button>
          </div>
        </form>
      </aside>
    </>
  );
}
