# Portal da Secretaria de Esportes de Paudalho

Portal institucional público, painel administrativo e PWA da Secretaria Municipal de Esportes de Paudalho-PE.

## Tecnologias

- Next.js App Router e React
- TypeScript
- Supabase (Database, Auth e Storage)
- Netlify (hospedagem prevista)
- GitHub (código-fonte)

## Desenvolvimento local

Requisitos: Node.js 20.9 ou superior.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Preencha `.env.local` com a URL do projeto Supabase e a chave pública publishable. Nunca use a chave `service_role` no navegador ou em variáveis com prefixo `NEXT_PUBLIC_`.

## Situação

- [x] Estrutura inicial Next.js
- [x] Primeira página pública responsiva
- [ ] Conexão de leitura com Supabase
- [ ] Páginas internas de notícias, calendário, projetos e competições
- [ ] Painel administrativo e login
- [ ] Armazenamento de imagens
- [ ] PWA
- [ ] SEO, testes e publicação

Conteúdos de exemplo não foram cadastrados como notícias ou eventos oficiais. Informações institucionais, contatos, logos e links oficiais deverão ser fornecidos e validados pela Secretaria.