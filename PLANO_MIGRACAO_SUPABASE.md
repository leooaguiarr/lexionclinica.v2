# Integração com Banco de Dados (Supabase Self-Hosted)

Este plano foi ajustado para mantermos o **Supabase Self-Hosted** que você já tem rodando no seu Coolify, descartando a migração para o Firebase.

**Por que não usar o Firebase neste caso?**
Como você mencionou o **n8n**, migrar para o Firebase quebraria a automação atual, pois o n8n está configurado para inserir dados no Postgres (Supabase). Além disso, no Postgres você já possui *constraints* importantes (como o `btree_gist` que impede o n8n de fazer agendamentos no mesmo horário para o mesmo dentista) que o NoSQL (Firebase) não suporta nativamente.

## Pré-requisitos (Ação Necessária)

> [!IMPORTANT]
> **Credenciais de Acesso:**
> Para implementarmos, você precisará definir no seu arquivo `.env.local` na raiz do projeto:
> ```env
> NEXT_PUBLIC_SUPABASE_URL=https://supabase.lexionconsultoria.tech:8000
> NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key-do-coolify
> ```
> *(Não faça commit deste arquivo no repositório)*.

## Questões em Aberto (A confirmar)

> [!WARNING]
> 1. **Mapeamento do Banco:** Já que as 16 tabelas e o seed já estão criados no banco via Coolify, precisamos confirmar se o nome das tabelas segue um padrão em português (ex: `pacientes`, `agendamentos`) ou inglês (`patients`, `appointments`).
> 2. **Automação do n8n:** Atualmente o n8n apenas insere em `agendamentos` ou ele atualiza os status de presença também? Podemos assumir que a tabela `agendamentos` já tem as colunas `data_inicio`, `data_fim` e `id_profissional`?

## Mudanças Propostas

A arquitetura envolverá a conexão oficial com seu backend.

### Configuração do Supabase Client

#### [NEW] `src/lib/supabase.ts`
- Inicialização do client Supabase (`createClient`).

#### [NEW] `src/hooks/useSupabase.ts`
- Abstração em Hooks customizados para buscar as tabelas do seu Supabase (`usePatients`, `useAppointments`).
- Utilização da funcionalidade Realtime do Supabase (`.channel('custom-all-channel').on('postgres_changes', ...).subscribe()`) para manter a agenda sincronizada sem precisar de F5 quando o n8n inserir um agendamento novo.

### Refatoração dos Componentes

#### [MODIFY] Componentes de Agenda (`agenda-view.tsx`, `appointment-drawer.tsx`, `appointment-modal.tsx`)
- Trocar a leitura de `mock-data.ts` para um fetch via `supabase.from('agendamentos').select('*')`.
- Integrar com o Realtime para que novos agendamentos do n8n pipoquem na tela magicamente.

#### [MODIFY] Prontuário & Odontograma (`odontograma.tsx`)
- Ler e gravar os diagnósticos dos dentes na tabela `odontogramas` (ou similar) atrelada ao `paciente_id`.

## Plano de Verificação

### Testes Manuais
1. Rodar um teste local disparando o Webhook do n8n.
2. Observar se o agendamento aparece na tela da Agenda (Visão Diária) instantaneamente via Supabase Realtime, sem atualizar a página.
3. Testar a criação de agendamento pela própria interface Next.js.
