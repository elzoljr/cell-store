# Cell & Game — Single Page (React + Vite)

Landing page de uma loja de celulares e games com tema laranja, preto e branco. Construída com React e Vite.

## Rodando localmente

1) Instale as dependências:

```bash
npm install
```

2) Ambiente de desenvolvimento:

```bash
npm run dev
```

3) Build de produção:

```bash
npm run build
npm run preview
```

## Estrutura

- `index.html`: HTML base
- `src/App.jsx`: Página principal (hero, catálogo com abas, features e footer)
- `src/main.jsx`: Bootstrap do React
- `src/styles.css`: Estilos globais e tema
- `vite.config.js`: Configuração do Vite

## Personalização

- Cores principais em `:root` no `src/styles.css` (`--orange`, `--black`, etc.)
- Produtos de exemplo definidos em `src/App.jsx` no objeto `allProducts`.

## Licença

Uso livre para fins educacionais e comerciais. Ajuste conforme necessidade.
