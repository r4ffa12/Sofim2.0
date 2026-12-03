# SofiM — Social Media (Sofia & Maria)

Landing page em **React + Vite** da dupla de Social Media **Sofia & Maria** (`@sofim.socialmedia`).

## Como rodar localmente (porta 8080)

```bash
npm install
npm run dev
```

Abra no navegador: **http://localhost:8080**

Qualquer alteração salva em `src/` atualiza automaticamente na tela (Hot Module Replacement).

## Onde editar textos, planos, vídeos e contatos

Todo o conteúdo da página está centralizado em [`src/data/content.js`](./src/data/content.js):
- Textos da capa, história da Maria e da Sofia, planos e serviços
- IDs dos vídeos do Vimeo (portfólio e eventos)
- Telefones de WhatsApp, e-mail, Instagram e URL do Google Apps Script

## Build para produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.
