# Site pessoal

Currículo e projetos. Next.js 15, TypeScript e Tailwind CSS 4, com todas as páginas estáticas e sem banco de dados.

## Rodar

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm run lint
```

## Atualizar o conteúdo

| O que | Onde |
| --- | --- |
| Contato, experiência, tecnologias, endereço do site | `src/data/site.ts` |
| Projetos e a cor de cada um | `src/data/projects.ts` |
| Estudos de caso (um bloco por caso, página em `/casos/{slug}`) | `src/data/cases.ts` |
| Capturas dos projetos | `public/projetos` |

Cada projeto tem três capturas: `id-1440.avif` e `id-720.avif` (tela de 1440 x 870) e `id-celular.avif` (480 x 960).

## Currículo em PDF

O botão "Salvar currículo em PDF" abre a impressão do navegador. O layout do currículo fica em `src/components/PrintResume.tsx` e usa os mesmos dados do site.

## Testes

Jest com React Testing Library. Os testes ficam em `tests/`.

| Comando | O que faz |
| --- | --- |
| `npm test` | Roda tudo uma vez |
| `npm run test:watch` | Roda de novo a cada alteração |
| `npm run test:coverage` | Mostra a cobertura |
| `npm run typecheck` | Confere os tipos |

Ao adicionar um projeto ou estudo de caso, os testes avisam se faltar imagem, se um link não tiver destino ou se a página tiver problemas de acessibilidade.
