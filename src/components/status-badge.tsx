import { cn } from "@/lib/utils";

export function StatusBadge({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  const isSuccess =
    status === "Ativo" ||
    status === "Confirmado" ||
    status === "Pago" ||
    status === "Atendido" ||
    status === "Concluído";

  const isDanger =
    status === "Cancelado" ||
    status === "Faltou" ||
    status === "Atrasado" ||
    status === "Inadimplente" ||
    status === "Em atraso";

  const isWarning =
    status === "Pendente" ||
    status === "Parcial" ||
    status === "Aguardando" ||
    status === "Agendado";

  const isInfo =
    status === "Particular" ||
    status === "Convênio" ||
    status === "Em atendimento";

  const cls = isSuccess
    ? "badge-success"
    : isDanger
      ? "badge-danger"
      : isWarning
        ? "badge-warning"
        : isInfo
          ? "badge-info"
          : "";

  return (
    <span className={cn("badge", cls, className)}>
      <span className="badge-dot" />
      <span>{status}</span>
    </span>
  );
}
