# INSTRUÇÕES PARA O CLAUDE CODE — Projeto Amazonorte

## O QUE VOCÊ VAI ENCONTRAR NESTA PASTA

Todos os arquivos do projeto já estão prontos. Sua tarefa é apenas instalar as dependências e subir o servidor de desenvolvimento.

---

## ESTRUTURA DE ARQUIVOS (já criados)

```
amazonorte/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── assets/
│       ├── hero-Bt9XCALF.jpg       ← COLOQUE AQUI
│       ├── about-BlFsrIbO.jpg      ← COLOQUE AQUI
│       ├── equipment-VQao7S_B.jpg  ← COLOQUE AQUI
│       └── fleet-DdUqTVbw.jpg     ← COLOQUE AQUI
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    └── components/
        ├── Header.tsx
        ├── Hero.tsx
        ├── Stats.tsx
        ├── Sobre.tsx
        ├── Servicos.tsx
        ├── Equipamentos.tsx
        ├── Diferenciais.tsx
        ├── Atuacao.tsx
        ├── Clientes.tsx
        ├── Contato.tsx
        ├── Footer.tsx
        └── WhatsAppButton.tsx
```

---

## PASSO A PASSO

### 1. Verifique se as 4 imagens estão em `public/assets/`

Os nomes dos arquivos devem ser exatamente:
- `hero-Bt9XCALF.jpg`
- `about-BlFsrIbO.jpg`
- `equipment-VQao7S_B.jpg`
- `fleet-DdUqTVbw.jpg`

### 2. Instale as dependências

```bash
npm install
```

### 3. Suba o servidor de desenvolvimento

```bash
npm run dev
```

O site abrirá em `http://localhost:5173`

### 4. Para gerar o build de produção (quando quiser fazer deploy)

```bash
npm run build
```

Os arquivos finais estarão na pasta `dist/`.

---

## TECNOLOGIAS USADAS

- **React 19** + **TypeScript**
- **Vite 6** (bundler)
- **Lucide React** (ícones — os mesmos do original)
- CSS puro com variáveis customizadas (sem Tailwind — mais simples de manter)

---

## FUNCIONALIDADES INCLUÍDAS

- Header sticky com backdrop blur e menu mobile hambúrguer
- Hero com imagem de fundo, overlay gradiente e animação `fade-up`
- Barra de stats (27 anos, +1000 operações, 100% Norte, BR)
- Seção Sobre com imagem + cards Missão/Visão/Segurança/Compromisso
- 7 cards de Serviços com barra de hover deslizante e número sobreposto
- Equipamentos com lista em grid e sticky lateral
- Seção Diferenciais com fundo escuro e imagem de frota
- Área de Atuação com SVG animado (pontos pulsando no mapa)
- Carrossel de Clientes com `animate-marquee` em loop infinito e fade nas bordas
- CTA de Contato com background da imagem hero
- Footer completo com endereço, telefone, e-mail e navegação
- Botão flutuante do WhatsApp com glow verde

---

## SE ALGO NÃO FUNCIONAR

**Erro de imagem não encontrada:**
Confirme que os arquivos estão em `public/assets/` com os nomes exatos.

**Erro de TypeScript:**
```bash
npm install --save-dev @types/react @types/react-dom
```

**Porta ocupada:**
```bash
npm run dev -- --port 3000
```
