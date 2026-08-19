"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalendarIcon,
  Clock,
  User,
  Users,
  Sparkles,
  Phone,
  MessageCircle,
  Stethoscope,
  Filter,
  CheckCircle2,
  AlertCircle,
  UserCheck,
} from "lucide-react";
import {
  appointments as initialAppointments,
  professionals,
  professionalDetails,
  type Appointment,
  type CareType,
  type Status,
} from "@/lib/mock-data";
import {
  MOCK_TODAY,
  addDays,
  isSameDay,
  isoDate,
  startOfWeek,
  weekRangeLong,
  weekRangeShort,
  weekdayLabel,
  dayLabelLong,
  addMinutes,
} from "@/lib/dates";
import { AppointmentDrawer } from "./appointment-drawer";
import { AppointmentModal } from "./appointment-modal";
import { PageHeader } from "./page-header";
import { SummaryCard } from "./summary-card";

// Slots de 30 em 30 minutos das 08:00 às 18:00
const slots = Array.from(
  { length: 20 },
  (_, i) =>
    `${String(8 + Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`,
);

type ViewMode = "semana" | "dia";

export function AgendaView() {
  const [appointmentsList, setAppointmentsList] =
    useState<Appointment[]>(initialAppointments);
  const [viewMode, setViewMode] = useState<ViewMode>("semana");
  const [currentDate, setCurrentDate] = useState<Date>(MOCK_TODAY);
  const [typeFilter, setTypeFilter] = useState<"Todos" | CareType>("Todos");
  const [selectedProfessional, setSelectedProfessional] = useState(
    professionals[0],
  );

  // Drawer & Modal States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerDate, setDrawerDate] = useState(isoDate(MOCK_TODAY));
  const [drawerTime, setDrawerTime] = useState("09:00");
  const [drawerProf, setDrawerProf] = useState("Dra. Marina Lopes");

  const [activeModalAppt, setActiveModalAppt] = useState<Appointment | null>(
    null,
  );
  const [modalOpen, setModalOpen] = useState(false);

  // Computed Week Days
  const weekStart = useMemo(() => startOfWeek(currentDate), [currentDate]);
  const weekDays = useMemo(
    () => Array.from({ length: 5 }, (_, i) => addDays(weekStart, i)),
    [weekStart],
  );

  // Filtered Appointments
  const filteredAppointments = useMemo(() => {
    return appointmentsList.filter((a) => {
      const matchType = typeFilter === "Todos" || a.type === typeFilter;
      const matchProf =
        selectedProfessional === professionals[0] ||
        a.professional === selectedProfessional;
      return matchType && matchProf;
    });
  }, [appointmentsList, typeFilter, selectedProfessional]);

  // Daily Statistics
  const todayIso = isoDate(currentDate);
  const todayAppointments = useMemo(
    () => appointmentsList.filter((a) => a.date === todayIso),
    [appointmentsList, todayIso],
  );

  const confirmedCount = todayAppointments.filter(
    (a) =>
      a.status === "Confirmado" ||
      a.status === "Em atendimento" ||
      a.status === "Atendido",
  ).length;

  const inWaitingRoomCount = todayAppointments.filter(
    (a) => a.status === "Na recepção",
  ).length;

  const totalTodayValue = todayAppointments.reduce(
    (acc, a) => acc + (a.value || 0),
    0,
  );

  function handleOpenDrawer(date: string, time: string, prof?: string) {
    setDrawerDate(date);
    setDrawerTime(time);
    if (prof) setDrawerProf(prof);
    setDrawerOpen(true);
  }

  function handleCardClick(e: React.MouseEvent, appt: Appointment) {
    e.stopPropagation();
    setActiveModalAppt(appt);
    setModalOpen(true);
  }

  function handleUpdateStatus(id: number, newStatus: Status) {
    setAppointmentsList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a)),
    );
    if (activeModalAppt && activeModalAppt.id === id) {
      setActiveModalAppt((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  }

  function handleSaveNewAppointment(newAppt: Appointment) {
    setAppointmentsList((prev) => [newAppt, ...prev]);
  }

  return (
    <>
      {/* Header */}
      <PageHeader
        title="Agenda Médica & Odontológica"
        description={
          viewMode === "semana"
            ? weekRangeLong(weekStart)
            : dayLabelLong(currentDate)
        }
        action={
          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
              <button
                onClick={() => setViewMode("semana")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === "semana"
                    ? "bg-teal-700 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Visão Semana
              </button>
              <button
                onClick={() => setViewMode("dia")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === "dia"
                    ? "bg-teal-700 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Visão Dia (Multi-Dentistas)
              </button>
            </div>

            <button
              className="button button-primary"
              onClick={() =>
                handleOpenDrawer(isoDate(currentDate), "09:00", "Dra. Marina Lopes")
              }
            >
              <Plus size={16} />
              <span className="hidden sm:inline">Novo agendamento</span>
            </button>
          </div>
        }
      />

      {/* Summary Metrics */}
      <div className="mb-5 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        <SummaryCard
          label="Consultas Hoje"
          value={String(todayAppointments.length)}
          note={`${20 - todayAppointments.length} horários livres`}
          icon={CalendarIcon}
        />
        <SummaryCard
          label="Confirmadas"
          value={String(confirmedCount)}
          note="Presença confirmada"
          trend={{ value: "85%", positive: true }}
          icon={CheckCircle2}
        />
        <SummaryCard
          label="Na Sala de Espera"
          value={String(inWaitingRoomCount)}
          note="Pacientes na recepção"
          icon={UserCheck}
        />
        <SummaryCard
          label="Faturamento Previsto"
          value={`R$ ${totalTodayValue.toLocaleString("pt-BR")}`}
          note="Produção clínica hoje"
          icon={Sparkles}
        />
      </div>

      {/* Main Agenda Panel */}
      <section className="panel overflow-hidden border border-slate-200/90 shadow-card">
        {/* Navigation & Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/50 p-3 sm:px-4">
          {/* Date Navigation */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              className="button !py-1.5 !px-2.5 text-xs font-semibold"
              onClick={() => setCurrentDate(MOCK_TODAY)}
            >
              Hoje
            </button>

            <button
              className="button !p-1.5 rounded-lg text-slate-500 hover:text-slate-900"
              aria-label="Anterior"
              onClick={() =>
                setCurrentDate((d) =>
                  addDays(d, viewMode === "semana" ? -7 : -1),
                )
              }
            >
              <ChevronLeft size={16} />
            </button>

            <button
              className="button !p-1.5 rounded-lg text-slate-500 hover:text-slate-900"
              aria-label="Próximo"
              onClick={() =>
                setCurrentDate((d) =>
                  addDays(d, viewMode === "semana" ? 7 : 1),
                )
              }
            >
              <ChevronRight size={16} />
            </button>

            <span className="ml-1 text-xs sm:text-sm font-bold text-slate-800">
              {viewMode === "semana"
                ? weekRangeShort(weekStart)
                : dayLabelLong(currentDate)}
            </span>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Type Filter */}
            <div className="flex rounded-xl bg-slate-200/70 p-1">
              {(["Todos", "Particular", "Convênio"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setTypeFilter(v)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                    typeFilter === v
                      ? "bg-white text-teal-800 shadow-2xs font-bold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>

            {/* Professional Filter (only in week view) */}
            {viewMode === "semana" && (
              <select
                className="select !w-auto !h-8 !py-0 text-xs font-medium"
                value={selectedProfessional}
                onChange={(e) => setSelectedProfessional(e.target.value)}
              >
                {professionals.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* VIEW MODE 1: VISÃO SEMANA (5 dias)                  */}
        {/* ---------------------------------------------------- */}
        {viewMode === "semana" && (
          <div className="overflow-x-auto">
            <div className="min-w-[900px] grid grid-cols-[68px_repeat(5,1fr)] bg-slate-100/50">
              {/* Header: Top-Left Empty Cell */}
              <div className="h-12 border-b border-r border-slate-200/80 bg-white" />

              {/* Day Headers */}
              {weekDays.map((d) => {
                const isToday = isSameDay(d, MOCK_TODAY);
                return (
                  <div
                    key={isoDate(d)}
                    className={`flex h-12 flex-col items-center justify-center border-b border-r border-slate-200/80 bg-white text-xs font-semibold ${
                      isToday
                        ? "bg-teal-50/70 text-teal-800 font-bold border-b-2 !border-b-teal-600"
                        : "text-slate-700"
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      {weekdayLabel(d)}
                      {isToday && (
                        <span className="rounded bg-teal-600 px-1.5 py-0.2 text-[9px] font-bold text-white uppercase">
                          Hoje
                        </span>
                      )}
                    </span>
                  </div>
                );
              })}

              {/* Time Slots & Cells */}
              {slots.map((time) => (
                <div className="contents" key={time}>
                  {/* Time Label Column */}
                  <div className="h-14 border-b border-r border-slate-200/70 bg-slate-50/50 pr-2 pt-1 text-right text-[11px] font-mono text-slate-500">
                    {time}
                  </div>

                  {/* 5 Day Columns */}
                  {weekDays.map((d) => {
                    const date = isoDate(d);
                    const isToday = isSameDay(d, MOCK_TODAY);
                    const matchingAppts = filteredAppointments.filter(
                      (a) => a.date === date && a.start === time,
                    );

                    return (
                      <div
                        key={date}
                        className={`relative h-14 border-b border-r border-slate-200/60 bg-white transition-colors hover:bg-teal-50/30 ${
                          isToday ? "bg-teal-50/10" : ""
                        }`}
                        onClick={() =>
                          handleOpenDrawer(
                            date,
                            time,
                            selectedProfessional !== "Todos os profissionais"
                              ? selectedProfessional
                              : "Dra. Marina Lopes",
                          )
                        }
                      >
                        {/* Lunch break indicator */}
                        {d.getDay() === 4 && time === "13:00" && (
                          <div className="absolute inset-1 grid place-items-center rounded-lg bg-slate-100/90 text-[10px] font-semibold text-slate-400 border border-dashed border-slate-200">
                            Intervalo de almoço
                          </div>
                        )}

                        {/* Render Appointments starting at this slot */}
                        {matchingAppts.map((a) => {
                          const heightPx = a.duration * 56 - 6; // 56px per 30m slot
                          const isPrivate = a.type === "Particular";

                          return (
                            <div
                              key={a.id}
                              style={{
                                height: `${heightPx}px`,
                                zIndex: 10,
                              }}
                              onClick={(e) => handleCardClick(e, a)}
                              className={`absolute inset-x-1 top-1 rounded-xl p-2 text-left cursor-pointer transition-all duration-150 hover:shadow-md hover:scale-[1.01] border flex flex-col justify-between ${
                                isPrivate
                                  ? "bg-gradient-to-br from-teal-50/95 to-teal-100/70 border-teal-300/80 text-teal-950 shadow-2xs"
                                  : "bg-gradient-to-br from-indigo-50/95 to-indigo-100/70 border-indigo-300/80 text-indigo-950 shadow-2xs"
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-1 mb-0.5">
                                  <span className="font-bold text-xs truncate leading-tight">
                                    {a.patient}
                                  </span>
                                  <span
                                    className={`h-2 w-2 rounded-full shrink-0 ${
                                      a.status === "Na recepção"
                                        ? "bg-amber-500 animate-pulse"
                                        : a.status === "Em atendimento"
                                          ? "bg-teal-600"
                                          : a.status === "Atendido"
                                            ? "bg-blue-500"
                                            : "bg-emerald-500"
                                    }`}
                                    title={`Status: ${a.status}`}
                                  />
                                </div>

                                <p className="text-[11px] font-medium text-slate-600 truncate">
                                  {a.procedure}
                                </p>
                              </div>

                              <div className="flex items-center justify-between text-[10px] text-slate-500 border-t border-black/5 pt-1 mt-1">
                                <span className="truncate max-w-[90px] font-semibold text-slate-700">
                                  {a.professional.replace("Dr. ", "").replace("Dra. ", "")}
                                </span>
                                <span className="font-mono bg-white/70 px-1 py-0.2 rounded border border-black/5">
                                  {a.start} ({a.duration * 30}m)
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* VIEW MODE 2: VISÃO DIA MULTI-PROFISSIONAIS           */}
        {/* ---------------------------------------------------- */}
        {viewMode === "dia" && (
          <div className="overflow-x-auto">
            <div className="min-w-[900px] grid grid-cols-[68px_repeat(3,1fr)] bg-slate-100/50">
              {/* Header: Top-Left Empty Cell */}
              <div className="h-14 border-b border-r border-slate-200/80 bg-white" />

              {/* 3 Columns for 3 Professionals */}
              {professionalDetails.map((prof) => {
                const countToday = appointmentsList.filter(
                  (a) => a.date === todayIso && a.professional === prof.name,
                ).length;

                return (
                  <div
                    key={prof.name}
                    className="flex h-14 items-center justify-between px-4 border-b border-r border-slate-200/80 bg-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="grid h-9 w-9 place-items-center rounded-xl font-bold text-xs text-white shadow-2xs"
                        style={{ backgroundColor: prof.color }}
                      >
                        {prof.avatar}
                      </div>
                      <div>
                        <p className="font-bold text-xs sm:text-sm text-slate-900 leading-tight">
                          {prof.name}
                        </p>
                        <p className="text-[10px] text-slate-400">{prof.specialty}</p>
                      </div>
                    </div>

                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                      {countToday} agendados
                    </span>
                  </div>
                );
              })}

              {/* Time Slots */}
              {slots.map((time) => (
                <div className="contents" key={time}>
                  {/* Time Label Column */}
                  <div className="h-16 border-b border-r border-slate-200/70 bg-slate-50/50 pr-2 pt-1 text-right text-[11px] font-mono text-slate-500">
                    {time}
                  </div>

                  {/* 3 Professional Columns */}
                  {professionalDetails.map((prof) => {
                    const matchingAppts = filteredAppointments.filter(
                      (a) =>
                        a.date === todayIso &&
                        a.professional === prof.name &&
                        a.start === time,
                    );

                    return (
                      <div
                        key={prof.name}
                        className="relative h-16 border-b border-r border-slate-200/60 bg-white transition-colors hover:bg-teal-50/30"
                        onClick={() =>
                          handleOpenDrawer(todayIso, time, prof.name)
                        }
                      >
                        {matchingAppts.map((a) => {
                          const heightPx = a.duration * 64 - 6; // 64px per 30m slot in day view
                          const isPrivate = a.type === "Particular";

                          return (
                            <div
                              key={a.id}
                              style={{
                                height: `${heightPx}px`,
                                zIndex: 10,
                              }}
                              onClick={(e) => handleCardClick(e, a)}
                              className={`absolute inset-x-1.5 top-1 rounded-xl p-2.5 text-left cursor-pointer transition-all duration-150 hover:shadow-md hover:scale-[1.01] border flex flex-col justify-between ${
                                isPrivate
                                  ? "bg-gradient-to-br from-teal-50/95 to-teal-100/70 border-teal-300/80 text-teal-950 shadow-2xs"
                                  : "bg-gradient-to-br from-indigo-50/95 to-indigo-100/70 border-indigo-300/80 text-indigo-950 shadow-2xs"
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-1 mb-1">
                                  <span className="font-bold text-sm truncate leading-tight">
                                    {a.patient}
                                  </span>
                                  <span
                                    className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                                      a.status === "Na recepção"
                                        ? "bg-amber-100 text-amber-800 border border-amber-300 animate-pulse"
                                        : a.status === "Em atendimento"
                                          ? "bg-teal-700 text-white"
                                          : a.status === "Atendido"
                                            ? "bg-blue-100 text-blue-800"
                                            : "bg-emerald-100 text-emerald-800"
                                    }`}
                                  >
                                    {a.status}
                                  </span>
                                </div>

                                <p className="text-xs font-medium text-slate-700 truncate">
                                  {a.procedure}
                                </p>
                              </div>

                              <div className="flex items-center justify-between text-xs text-slate-500 border-t border-black/5 pt-1.5 mt-1">
                                <span className="font-mono font-semibold text-slate-800">
                                  {a.start} – {addMinutes(a.start, a.duration * 30)}
                                </span>
                                <span className="font-semibold text-teal-800">
                                  R$ {a.value}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Appointment Creation Drawer */}
      <AppointmentDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialDate={drawerDate}
        initialTime={drawerTime}
        initialProfessional={drawerProf}
        onSaveAppointment={handleSaveNewAppointment}
      />

      {/* Existing Appointment Details & Status Modal */}
      <AppointmentModal
        appointment={activeModalAppt}
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setActiveModalAppt(null);
        }}
        onUpdateStatus={handleUpdateStatus}
      />
    </>
  );
}
