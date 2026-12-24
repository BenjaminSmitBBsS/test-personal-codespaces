# AGENTS.md — dlc-4-ag2, Antigravity-variant van datalabcoach (laag 0)

Lees dit eerst, daarna `CONTEXT.md` en `STATUS.md`.

## Vaste volgorde (Ben, 24 december 2026)
**Ben -> Ben's Mother -> ICM -> gereedschap.**
Ben beslist. Mother (privé repo `bens-mother`) kent zijn verhaal en
verdeelt het werk; deel per klus alleen de nodige slice. Persoonlijk
verhaal nooit in een klant-repo, secrets nergens in chat.
GitHub is bron/backup, Cloudflare is basis/preview. Geen automatische
deploy bij een commit; uploaden alleen op Bens go.

## Varianten, niet door elkaar halen
- `datalabcoach` = hoofdbron/live, variant 004. Privé repo
  `BBsSolutions-Hosting-FreemiumApps/datalabcoach`, Cloudflare Pages
  `datalab-museai` (direct upload), live op datalabcoach.nl,
  noindex tot Ben "openbaar" zegt.
- `dlc-4-ag2` = deze repo, de Antigravity-variant. Repo
  `BBsSolutions-Hosting-FreemiumApps/dlc-4-ag2` (nu publiek, zie
  STATUS), branch `main`. Cloudflare Pages-project `dlc-4-ag2`,
  Direct Upload, geen Connect to Git, preview op
  dlc-4-ag2.bbss.pro, noindex.
- `dlc2` = aparte ICM-testworkspace. Daaruit wordt niets gedeployd.
  Deze repo is niet dlc2, ook al kwam de ICM-structuur daarvandaan.
- Bens eigen datalab.bbss.pro niet aanraken.

## Regels
- Eerst audit/rapport, fix pas na Bens expliciete ja.
  Eén bouwer per ronde, nooit twee AI's tegelijk op dezelfde repo.
- `STATUS.md` is overdrachtspunt, `CHANGELOG.md` bijhouden,
  Nederlandse commits, Ben merget squash-only.
- Preview before execute: eerst laten zien, dan pas live.
- Nooit deployen, publiceren of klanten/leads benaderen zonder go.
- `content.json` is de enige inhoudsbron; `content.en.json` is de
  Engelse variant daarvan. Prijzen incl. btw: Kickstart €27,50,
  Boost €135–265, Op afstand €19,50, CMS·CRM €250–400.
  Naam exact: BENjamin Smit van BenBuilds Solutions.
- Elke pagina één scherm, zo min mogelijk scrollen op
  tablet/desktop. Op mobiel (<768px) geen passend schalen:
  normaal scrollen op leesbare tekstgrootte. Tekstband vast
  onderaan boven de footer, woorden
  aanklikbaar. Vaktaal aanklikbaar naar uitleg op de site zelf.
- Geeft dezelfde stap opnieuw dezelfde uitkomst, stop met herhalen
  en wissel van aanpak of leg Ben een keuze voor.

## Kaart
- `CONTEXT.md` — routing, welke stage openstaat
- `SPEC.md` — contentcontract voor deze site
- `content.json` / `content.en.json` — inhoud NL / EN
- `index.html` — statische voorkant, haalt content op met fetch
- `llms.txt` — gegenereerd uit content.json (`generate-llms.py`)
- `STATUS.md` — overdrachtspunt en open punten
- `CHANGELOG.md` — wijzigingen per ronde
- `_config/` — vaste regels en procedure
- `stages/00-inventarisatie/` t/m `stages/05-live/` — contract per stap
- `deploy-pages.mjs` — alleen na Bens go, met `DEPLOY_GO=ja`
