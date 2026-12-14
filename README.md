# PRM Engenharia — site institucional

Site de [engenhariaprm.com](https://engenhariaprm.com), feito com o template [AstroWind](https://github.com/arthelokyo/astrowind) (Astro + Tailwind CSS, licença MIT).

## Páginas

| Página | Arquivo |
| --- | --- |
| Início | `src/pages/index.astro` |
| Serviços | `src/pages/servicos.astro` |
| Residencial Rio de Janeiro II | `src/pages/residencial-rio-de-janeiro-ii.astro` |
| Sobre | `src/pages/sobre.astro` |
| Portal do Cliente (apresentação) | `src/pages/portal-do-cliente.astro` |
| Contato / orçamento | `src/pages/contato.astro` |
| Política de Privacidade | `src/pages/politica-de-privacidade.astro` |

- Telefone, WhatsApp e e-mail: `src/navigation.ts` (objeto `CONTACT`).
- Fotos: `src/data/media.ts` (as da Unsplash são ilustrativas; troque por fotos reais das obras).
- Cores e fontes: `src/components/CustomStyles.astro`.

O Portal do Cliente em si (`/login`, `/dashboard`, `/client`) é outra aplicação, que continua no servidor como `portal.html`; o `.htaccess` direciona essas rotas para ela.

## Comandos

```bash
npm install
npm run dev                  # http://localhost:4321
scripts/build.sh producao    # gera dist/ para a raiz do site
scripts/build.sh previa      # gera dist/ para /previa-prm/ (sem indexação)
```

Requer Node.js 22.22.3 ou mais recente.
