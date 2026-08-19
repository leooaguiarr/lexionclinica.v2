"use client";

import { useState } from "react";
import {
  Plus,
  Stethoscope,
  Calendar,
  CheckCircle2,
  FileText,
  Clock,
  Sparkles,
  User,
  X,
  Pill,
} from "lucide-react";
import { professionalDetails } from "@/lib/mock-data";

export interface ClinicalEvolution {
  id: string;
  date: string;
  author: string;
  authorCro?: string;
  authorSpecialty?: string;
  procedure: string;
  teeth?: string;
  complaint?: string;
  description: string;
  prescription?: string;
  nextStep?: string;
}

const INITIAL_EVOLUTIONS: ClinicalEvolution[] = [
  {
    id: "evo-1",
    date: "12/07/2026 às 14:30",
    author: "Dra. Marina Lopes",
    authorCro: "CRO-MG 45.892",
    authorSpecialty: "Ortodontia & Clínica Geral",
    procedure: "Manutenção de Aparelho Autoligado",
    teeth: "Arcada Superior e Inferior",
    complaint: "Paciente relata leve incômodo no dente 16 após mastigação dura.",
    description:
      "Realizada troca de arco superior para 0.18 termoativado. Inspeção visual no dente 16 constatando lesão de cárie inicial em esmalte. Agendada restauração estética para a próxima semana.",
    prescription: "Sem prescrição necessária no momento.",
    nextStep: "Restauração dente 16 em 21/07.",
  },
  {
    id: "evo-2",
    date: "18/05/2026 às 10:00",
    author: "Dra. Ana Beatriz",
    authorCro: "CRO-MG 51.233",
    authorSpecialty: "Odontopediatria & Estética",
    procedure: "Faceta em Resina Direta",
    teeth: "Dente 21",
    complaint: "Queixa estética de espaço entre dentes centrais.",
    description:
      "Profilaxia prévia com pedra-pomes. Condicionamento ácido 37% por 15s, aplicação do sistema adesivo Single Bond Universal e estratificação de resina composta esmalte/dentina cor A2. Acabamento e polimento com discos Sof-Lex e pasta diamantada. Paciente extremamente satisfeita.",
    nextStep: "Controle de polimento em 6 meses.",
  },
  {
    id: "evo-3",
    date: "10/03/2026 às 09:15",
    author: "Dr. Rafael Costa",
    authorCro: "CRO-MG 38.104",
    authorSpecialty: "Implantodontia & Cirurgia",
    procedure: "Avaliação Tomográfica & Planejamento",
    teeth: "Região do 46",
    complaint: "Ausência dentária há mais de 2 anos.",
    description:
      "Análise de tomografia cone beam demonstrando altura e espessura óssea adequadas (8.5mm de largura por 13mm de altura útil). Planejada instalação de implante Cone Morse 3.75 x 11.5mm com carga tardia.",
    prescription: "Amoxicilina 500mg 1h antes do procedimento cirúrgico.",
    nextStep: "Cirurgia de implante agendada.",
  },
];

export function ClinicalTimeline({ patientName }: { patientName: string }) {
  const [evolutions, setEvolutions] =
    useState<ClinicalEvolution[]>(INITIAL_EVOLUTIONS);
  const [modalOpen, setModalOpen] = useState(false);

  // Form states
  const [author, setAuthor] = useState("Dra. Marina Lopes");
  const [procedure, setProcedure] = useState("");
  const [teeth, setTeeth] = useState("");
  const [complaint, setComplaint] = useState("");
  const [description, setDescription] = useState("");
  const [prescription, setPrescription] = useState("");
  const [nextStep, setNextStep] = useState("");

  function handleSaveEvolution(e: React.FormEvent) {
    e.preventDefault();
    if (!procedure || !description) return;

    const prof = professionalDetails.find((p) => p.name === author);
    const newEvo: ClinicalEvolution = {
      id: `evo-${Date.now()}`,
      date: "Hoje às 12:40",
      author,
      authorCro: prof?.cro || "CRO-MG 45.892",
      authorSpecialty: prof?.specialty || "Clínica Geral",
      procedure,
      teeth,
      complaint,
      description,
      prescription,
      nextStep,
    };

    setEvolutions([newEvo, ...evolutions]);
    setModalOpen(false);

    // Reset
    setProcedure("");
    setTeeth("");
    setComplaint("");
    setDescription("");
    setPrescription("");
    setNextStep("");
  }

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Prontuário & Evolução Clínica
          </h2>
          <p className="text-xs text-slate-500">
            Histórico completo de atendimentos, anamneses e procedimentos
            executados
          </p>
        </div>

        <button
          className="button button-primary"
          onClick={() => setModalOpen(true)}
        >
          <Plus size={16} />
          Nova Evolução Clínica
        </button>
      </div>

      {/* Timeline List */}
      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
        {evolutions.map((evo) => (
          <div key={evo.id} className="relative group">
            {/* Timeline Dot */}
            <div className="absolute -left-6 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-teal-600 text-white shadow-xs ring-4 ring-white">
              <Stethoscope size={11} />
            </div>

            {/* Evolution Card */}
            <div className="panel p-5 bg-white border-slate-200/90 shadow-2xs hover:shadow-card transition-all">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                      {evo.procedure}
                    </h3>
                    {evo.teeth && (
                      <span className="rounded bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-800 border border-teal-200">
                        {evo.teeth}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 flex items-center gap-1.5">
                    <span className="font-semibold text-slate-700">
                      {evo.author}
                    </span>
                    <span>• {evo.authorCro}</span>
                  </p>
                </div>

                <span className="text-xs font-medium text-slate-400 flex items-center gap-1 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100">
                  <Clock size={12} />
                  {evo.date}
                </span>
              </div>

              {/* Details Content */}
              <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                {evo.complaint && (
                  <div>
                    <span className="font-bold text-slate-900 text-xs uppercase tracking-wider block text-slate-400">
                      Queixa Principal:
                    </span>
                    <p className="mt-0.5 italic text-slate-600">
                      &quot;{evo.complaint}&quot;
                    </p>
                  </div>
                )}

                <div>
                  <span className="font-bold text-slate-900 text-xs uppercase tracking-wider block text-slate-400">
                    Descrição do Procedimento / Evolução:
                  </span>
                  <p className="mt-0.5 leading-relaxed">{evo.description}</p>
                </div>

                {evo.prescription && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs text-amber-900 flex items-start gap-2">
                    <Pill size={15} className="text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block">
                        Prescrição / Orientação Farmacológica:
                      </span>
                      <span>{evo.prescription}</span>
                    </div>
                  </div>
                )}

                {evo.nextStep && (
                  <div className="text-xs text-teal-800 font-medium flex items-center gap-1.5 pt-1">
                    <Sparkles size={13} className="text-teal-600" />
                    <span>Próximo Passo Clínico: {evo.nextStep}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New Evolution Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setModalOpen(false)}
          />
          <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-100 text-teal-800">
                  <Stethoscope size={17} />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Nova Anotação de Evolução
                  </h3>
                  <p className="text-xs text-slate-500">
                    Prontuário de {patientName}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveEvolution} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="label">
                  Profissional Autor
                  <select
                    className="select"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                  >
                    {professionalDetails.map((p) => (
                      <option key={p.name} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="label">
                  Dentes Envolvidos
                  <input
                    className="input"
                    placeholder="Ex: Dente 16, 21 ou Geral"
                    value={teeth}
                    onChange={(e) => setTeeth(e.target.value)}
                  />
                </label>
              </div>

              <label className="label">
                Procedimento Realizado
                <input
                  required
                  className="input"
                  placeholder="Ex: Restauração Resina Fotopolimerizável"
                  value={procedure}
                  onChange={(e) => setProcedure(e.target.value)}
                />
              </label>

              <label className="label">
                Queixa / Relato do Paciente
                <input
                  className="input"
                  placeholder="Ex: Dor ao mastigar alimentos frios..."
                  value={complaint}
                  onChange={(e) => setComplaint(e.target.value)}
                />
              </label>

              <label className="label">
                Descrição Técnica & Detalhes da Conduta
                <textarea
                  required
                  className="input !h-24 py-2 resize-none"
                  placeholder="Descreva materiais utilizados, anestésico, intercorrências e conduta..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </label>

              <label className="label">
                Prescrição Medicamentosa / Orientações (Opcional)
                <input
                  className="input"
                  placeholder="Ex: Ibuprofeno 600mg de 8/8h por 3 dias..."
                  value={prescription}
                  onChange={(e) => setPrescription(e.target.value)}
                />
              </label>

              <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4 mt-2">
                <button
                  type="button"
                  className="button"
                  onClick={() => setModalOpen(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="button button-primary">
                  <CheckCircle2 size={16} />
                  Salvar no Prontuário
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
