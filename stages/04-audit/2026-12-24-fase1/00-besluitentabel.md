# Fase 1 Review - 00-besluitentabel
- Datum: 2026-12-24
- Repo: BBsSolutions-Hosting-FreemiumApps/dlc-4-ag2
- Commit: 114fe2d
- Rol: read-only review
- Wijzigingen: geen

| ID | Bron(nen) | Bewijs/kern | Ernst | Categorie | Besluit | Actie | Eigenaar | Acceptatie |
|---|---|---|---|---|---|---|---|---|
| S-01 | 01-06 | STATUS.md noemt geen actuele stage; CONTEXT-route loopt dood | P0 | Routing | NU | Zet bovenaan STATUS.md exact één regel: Actuele stage: ... | Devin | STATUS bevat exact één stage; walk test slaagt |
| S-02 | 02,05 | Open ronde 48/EN niet gekoppeld aan stage 0-5 | P0 | Routing | NU | Koppel elke open ronde aan één stage | Devin | Willekeurige taak is in 1 stap naar stages/xx te herleiden |
| S-03 | 01,02,04,05,06 | STATUS/CHANGELOG/README/SPEC achterhaald; ronde 48 open terwijl gemerged; Stand oud; 44/47 gat | P1 | Overdracht | NU | Sync docs met main/live; update Stand/Open punten/CHANGELOG; markeer 44/47 | Devin | Geen tegenstrijdige merge/upload/EN-status |
| S-04 | 01,02,03,04,05 | Repo publiek + GitHub Pages auto vs “geen automatische deploy” | P1 | Risico | CHECK (Ben) | Ben kiest: repo privé/Pages uit of regel aanpassen; daarna docs/config | Ben + Devin | Geen auto-publicatie zonder go of expliciete uitzondering |
| S-05 | 01,02,03,04 | stage-outputs alleen LEESMIJ; startinfo.md/auditrapport ontbreken | P1/P2 | Structuur | NU | Maak ontbrekende outputs of pas contract aan | Devin | stages/*/output match CONTEXT |
| S-06 | 01,02,04 | Lumo in stage 02 opgezegd/ongedefinieerd | P2 | Verouderd | NU | Vervang door actuele tool of generieke rol | Devin | Stage 02 uitvoerbaar met huidige stack |
| S-07 | 03,04,05,06 | EN niet 100%; 4 names + index fallbacks; UI aria/thema NL | P1/P2 | Inhoud | CHECK + NU fix | Volledige scan content.en.json/index.html; fix bevestigde NL | Devin | Scanrapport + alle bevestigde NL weg |
| S-08 | 01,04,05,06 | llms.txt wijst naar datalabcoach.nl | P1/P2 | Consistentie | CHECK (Ben) | Ben beslist domein; daarna generator/llms | Ben + Devin | Domein klopt met bedoeling |
| S-09 | 04,05,06 | generate-llms.py hardcoded oude menu’s; mist detailroutes; alleen NL | P1/P2 | Consistentie | NU | Generator uit content.json; navigatie/detailroutes; EN-besluit | Devin | git diff leeg na generate; geen oude menu’s; detailroutes opgenomen of expliciet uitgesloten |
| S-10 | 01 | Dubbele regels AGENTS/_config/procedure | P2 | Dubbel | LATER | Consolideer naar AGENTS | Devin later | Eén bron per regel |
| S-11 | 03,04,05 | deploy-pages.mjs hardcoded /opt/hatch/bin/cloudflare | P2/P3 | Deploy | LATER | Documenteer/env var | Devin later | Script faalt niet onverwacht |
| S-12 | 01 | README wijst niet eerst naar AGENTS | P3 | Entryfile | NU klein | README eerste regel pointer naar AGENTS.md | Devin | Eén duidelijke ingang |
| S-13 | 01 | CLAUDE.md ontbreekt | CHECK | Ontbrekend | NEE | Laten zoals Ben koos | Ben | Geen actie |
| S-14 | 04,05 | Test/screenshot/auditbewijs niet in repo | P2 | Onderbouwing | LATER | Voeg bewijs toe of markeer extern | Devin later | Claims traceerbaar |
| S-15 | 06 | DE/FR melding onzichtbaar/menu sluit | P2 | UX | LATER | Menu open of DE/FR verbergen | Devin later | Melding zichtbaar of optie weg |
| S-16 | 05 | Prijzen/llms-claims niet één bron | P2 | Onderbouwing | LATER | Vergelijk content.json; bron toevoegen | Devin later | Eén bron |
