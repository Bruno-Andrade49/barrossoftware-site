-- Limite de uso do diagnóstico grátis do site (5 análises por IP por hora).
-- Rode este arquivo UMA vez no SQL Editor do Supabase (pode rodar de novo sem perder dados).
-- Guarda só um hash do IP (HMAC) e a hora. Nunca guarda o IP em si nem o endereço analisado.

create table if not exists public.diagnostico_uso (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists diagnostico_uso_ip_time on public.diagnostico_uso (ip_hash, created_at);

-- RLS ligada e nenhuma política: só o servidor do site (chave de serviço) lê e escreve.
alter table public.diagnostico_uso enable row level security;

-- Limpeza: o site já apaga registros com mais de 24 h de forma oportunista (1% das chamadas).
-- Se quiser garantir, rode periodicamente (ex.: agendado no Supabase):
--   delete from public.diagnostico_uso where created_at < now() - interval '24 hours';
