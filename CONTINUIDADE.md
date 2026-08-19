# Lx Clinicas — Ponto de Continuidade

> Atualizado em 19/08/2026. Leia isto antes de continuar o desenvolvimento.

## Estado atual

### Repositórios GitHub
- **Repositório v2 (Versão Atual com UI/UX Modernizada):** `https://github.com/leooaguiarr/lexionclinica.v2`
- **Repositório v1 (Legado):** `https://github.com/leooaguiarr/lx_clinicas`

### Backups de Segurança
- **Branch de segurança:** `backup-antes-redesign` (snapshot exato do MVP antes de qualquer alteração de UI/UX)
- **Tag Git:** `backup-v1.0-mvp`
- Para voltar a qualquer momento: `git checkout backup-antes-redesign`

### Frontend (branch `polimento-frontend`)
- **Next.js 16, React 19, TypeScript, Tailwind CSS**
- **Design System Moderno (Etapa 1 Concluída):**
  - Paleta cirúrgica e moderna baseada em Slate/Zinc + Deep Medical Teal (`#0F766E`, `#0D9488`) e acentos funcionais (`#059669`, `#D97706`, `#E11D48`, `#6366F1`).
  - Elevação com sombras suaves multi-camadas (`shadow-card`, `shadow-md`), eliminando aspecto plano/genérico de IA.
  - Tipografia com alinhamento numérico tabular (`tabular-nums`) para valores, horários e CPFs.
  - **AppShell renovado:** Sidebar translúcida com novo logotipo da clínica, card de status online, role badge (*Admin*) e navegação ativa refinada.
  - **Header com Live Time:** Data e hora contextual ("Quarta-feira, 19 de Agosto") e perfil moderno.
  - **Command Menu Global (`Ctrl + K` / `Cmd + K`):** Busca instantânea por pacientes (nome, CPF, telefone), atalhos de navegação e ações rápidas.
  - **StatusBadge com Glow Dot:** Indicadores de status com luz colorida (*Ativo, Confirmado, Pendente, Atrasado, etc.*).
  - **SummaryCard Elevado:** Cards de métricas com ícones estilizados, badges de tendência e foco na escaneabilidade.
- **Evolução da Agenda (Etapa 2 Concluída):**
  - **Visão Dupla:** Alternância instantânea entre **Visão Semana** e **Visão Dia Multi-Dentistas** (colunas lado a lado por profissional: Dra. Marina Lopes, Dr. Rafael Costa, Dra. Ana Beatriz).
  - **Duração Proporcional:** Cards de agendamento com altura dinâmica proporcional à duração do procedimento (ex: 1h = 2 slots, 1h30 = 3 slots), eliminando cards esmagados.
  - **Modal de Detalhes do Agendamento (`AppointmentModal`):** Clicar em qualquer card abre popover com dados completos, atalho direto para WhatsApp com mensagem pré-formatada, link para o prontuário e seletor rápido de status de presença (*Confirmado*, *Na Sala*, *Atendendo*, *Concluído*, *Falta*).
  - **Métricas em Tempo Real:** Contador de *Consultas Hoje*, *Confirmadas*, *Na Sala de Espera* e *Faturamento Previsto* atualizados dinamicamente ao mudar status ou agendar.
  - **Drawer Inteligente (`AppointmentDrawer`):** Pré-preenchimento ao clicar no slot livre do profissional, preenchimento automático por paciente cadastrado e cálculo dinâmico de duração/preço por procedimento.
- **Odontograma & Prontuário Especializado (Etapa 3 Concluída):**
  - **Odontograma Interativo (`Odontograma`):** Mapa dentário anatômico padrão FDI completo com 32 dentes (Quadrantes 1 a 4). Permite selecionar qualquer dente, aplicar diagnósticos com cores e legendas (*Hígido*, *Cárie*, *Restaurado*, *Canal*, *Coroa*, *Implante*, *Ausente*), definir procedimentos/valores e calcular automaticamente o Orçamento do Plano de Tratamento em tempo real.
  - **Evolução Clínica Estruturada (`ClinicalTimeline`):** Linha do tempo profissional de atendimentos com queixa do paciente, descrição do procedimento executado, prescrição medicamentosa, dentes envolvidos e CRO do dentista responsável. Formulário rápido "+ Nova Evolução Clínica".
  - **Alertas Médicos & Anamnese de Risco:** Cards de destaque no perfil do paciente para alergias medicamentosas (ex: Penicilina), condições sistêmicas (Hipertensão) e recomendações anestésicas.
  - **Documentos & Exames:** Galeria visual para radiografias panorâmicas, tomografias cone beam, fotos intraorais e termos de consentimento assinados.

### Banco de dados (Supabase self-hosted no Coolify)
- **Schema aplicado e rodando** no projeto "Banco de Dados - APPWEB" do Coolify
- 16 tabelas criadas, RLS habilitado em todas, policies multiempresa ativas
- Seed aplicado: 1 clínica ("Clínica Sorriso"), 3 profissionais, 3 convênios, 6 procedimentos, 5 pacientes, 2 agendamentos, 3 transações financeiras
- Backup do banco anterior (Lava Rápido) em `/tmp/backup_lava_rapido_20260722.sql` no container do Postgres
- **Constraint de exclusão** (`btree_gist`) impedindo sobreposição de horários por profissional
- **Idempotency key** para criação de agendamentos via n8n

### Infraestrutura Coolify
- **"Banco de Dados - APPWEB"** → nosso projeto. Supabase (Kong + Studio + Postgres + Auth + Storage)
- **"chatwoot - secretaria"** → NÃO TOCAR. Projeto separado do Chatwoot da secretária.
- Kong gateway: `https://supabase.lexionconsultoria.tech:8000` (Running/healthy)
- Supabase Studio: rodando (acessar pelo Coolify para ver o SQL Editor)

## Arquivos importantes

| Arquivo | Descrição |
|---------|-----------|
| `SPEC-LX-CLINICAS-MVP.md` | Especificação completa do MVP (27 seções) |
| `PROMPT-INICIAL-CODEX.md` | Prompt original que gerou o frontend |
| `src/app/globals.css` | Design system tokens, sombras, badges e utilitários modernos |
| `src/components/app-shell.tsx` | Shell principal (Sidebar moderna + Header com live clock) |
| `src/components/command-menu.tsx` | Spotlight de busca global (`Ctrl+K` / `Cmd+K`) |
| `src/components/agenda-view.tsx` | Agenda completa com Visão Semana e Visão Dia Multi-Dentistas |
| `src/components/appointment-modal.tsx` | Modal de detalhes rápidos e controle de fluxo de recepção |
| `src/components/appointment-drawer.tsx` | Drawer de criação com presets inteligentes e auto-complete |
| `src/components/odontograma.tsx` | Odontograma anatômico FDI interativo com plano de tratamento |
| `src/components/clinical-timeline.tsx` | Prontuário com linha do tempo de evolução clínica |
| `src/components/patient-profile.tsx` | Perfil do paciente com 6 abas completas e alertas médicos |
| `src/components/status-badge.tsx` | Badges de status com ponto de luz pulsante |
| `src/components/summary-card.tsx` | Cards de estatísticas com tipografia tabular |
| `src/lib/dates.ts` | Utilitários de data e formatação para agenda |
| `src/lib/mock-data.ts` | Dados mock e profissionais enriquecidos |

## Roteiro de Modernização UI/UX (Status)

- [x] **Etapa 1: Modernização do Design System & Shell Geral** (Concluído)
- [x] **Etapa 2: Evolução da Agenda** (Concluído)
- [x] **Etapa 3: Odontograma & Prontuário Especializado** (Concluído)

## Próximos Passos de Desenvolvimento (Integração Backend)
1. **Conectar frontend ao Supabase** — instalar `@supabase/supabase-js`, configurar client com variáveis de ambiente.
2. **Auth Real** — login com Supabase Auth (email/senha), vincular profile e clínica.
3. **CRUD com queries reais** — persistir agendamentos, ficha de pacientes e odontograma no Supabase.

## Como rodar localmente

```bash
npm install
npm run dev
# Abre em http://localhost:3000
```
