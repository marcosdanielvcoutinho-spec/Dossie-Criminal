# Dossiê Criminal 2.0

Reconstrução profissional do Dossiê Criminal em Next.js, Supabase, Tailwind e PWA, pronta para hospedagem no Netlify.

## Arquitetura

Frontend: Next.js App Router
Hospedagem: Netlify
Banco: Supabase PostgreSQL
Autenticação: Supabase Auth
Documentos: Supabase Storage
Estilo: Tailwind CSS
PWA: manifesto e ícone básico

## Como rodar localmente

1. Instale Node.js 20 ou superior.

2. Instale as dependências:

npm install

3. Crie o arquivo `.env.local` copiando `.env.example`:

NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=SUA_ANON_KEY

4. No Supabase, execute o arquivo:

supabase/schema.sql

5. Rode:

npm run dev

6. Acesse:

http://localhost:3000

## Como publicar no Netlify

1. Suba este projeto para o GitHub.
2. No Netlify, clique em Add new site.
3. Escolha Import from Git.
4. Selecione o repositório.
5. Build command: npm run build
6. Publish directory: .next
7. Adicione o plugin oficial @netlify/plugin-nextjs se o Netlify não detectar automaticamente.
8. Em Environment variables, adicione:

NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY

9. Faça o deploy.

## Configuração do Supabase

No Supabase, crie um projeto, vá em SQL Editor e execute `supabase/schema.sql`.

Depois vá em Authentication e crie seu usuário inicial.

## Observação de segurança

Esta versão usa Row Level Security no Supabase com políticas por usuário autenticado. Para uso real em escritório, recomenda-se revisar políticas, permissões por papel e storage privado antes de inserir dados sigilosos.