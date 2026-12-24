# datalabcoach.nl — dlc-4-ag2, Antigravity-variant

1-op-1 coaching om zelf je website, hosting, CMS en persoonlijke
AI-assistent te bouwen en te beheren. Doe het zelf, ik zit ernaast.

## Rol van deze repo (Ben, 24 december 2026)
`dlc-4-ag2` is de Antigravity-variant van datalabcoach, ingericht
volgens Ben -> Ben's Mother -> ICM -> gereedschap.
De hoofdbron voor live blijft de repo `datalabcoach` (variant 004,
live op datalabcoach.nl, nog noindex tot Ben "openbaar" zegt).
Deze variant heeft een eigen preview op dlc-4-ag2.bbss.pro
(Cloudflare Pages, Direct Upload, geen GitHub-koppeling, noindex).
`dlc2` is een aparte ICM-testworkspace; daaruit wordt niets
gedeployd. Bens eigen datalab.bbss.pro blijft ongemoeid.
Eén bouwer tegelijk; uploaden alleen op Bens go.

## Bestanden
- `AGENTS.md` / `CONTEXT.md` — ICM laag 0 en routing
- `SPEC.md` — contentcontract
- `content.json` — enige bron: 6 diensten, 34 termen, 42 stackTools,
  4 tarieven incl. btw
- `content.en.json` — Engelse variant, nog deels Nederlands
  (zie SPEC.md en STATUS.md)
- `index.html` — statische voorkant, haalt content op met fetch,
  hash-routes, één scherm tegelijk, NL/EN-switch
- `llms.txt` — gegenereerd uit content.json met `generate-llms.py`
- `stages/` — contract per stap, `STATUS.md` is het overdrachtspunt
- `deploy-pages.mjs` — alleen na Bens expliciete go:
  `DEPLOY_GO=ja node deploy-pages.mjs`
