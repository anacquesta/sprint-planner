# Sprint Planner

Divisão de tasks por dev, com horas da sprint abatidas automaticamente.
Front-end em HTML/JS puro (sem build) + 1 função serverless na Vercel + Upstash Redis (grátis) para os dados compartilhados.

## Publicar

1. Suba esta pasta para um repositório no GitHub.
2. Na Vercel: **Add New → Project** → importe o repositório (sem framework, sem build command).
3. No projeto: **Storage → Create/Connect → Upstash Redis** (plano free) → conecte ao projeto.
   Isso cria as variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN` automaticamente.
4. **Deployments → Redeploy** para as variáveis valerem. Pronto: todos os devs acessam a mesma URL e veem os mesmos dados.

## Rodar local
```
npm i -g vercel
npm install
vercel link && vercel env pull
vercel dev
```

## Observações
- Os dados são atualizados a cada 15 s e ao voltar para a aba.
- Sem login: qualquer pessoa com o link edita. Se precisar restringir, dá para adicionar um PIN simples na API.
