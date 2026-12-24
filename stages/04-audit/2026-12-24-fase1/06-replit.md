# Fase 1 Review - 06-replit
- Datum: 2026-12-24
- Repo: BBsSolutions-Hosting-FreemiumApps/dlc-4-ag2
- Commit: 114fe2d
- Rol: read-only review
- Wijzigingen: geen

Ik haal de repository read-only op in een tijdelijke map van deze sandbox, start de site lokaal en voer je zes tests uit. Ik wijzig, commit of push niets naar GitHub.


I'm noting that row 2 has a routes count of 102, so I'll write that down exactly.

De site werkt lokaal; de walk test via de repo-documentatie faalt, omdat STATUS.md niet zegt welke stage nu openstaat. Getest op main, commit 114fe2d, met een lokale webserver en headless Chromium.

ID	Test	Verwacht	Werkelijk	Bewijs/screenshot/log	Ernst	Actie	Zekerheid
T01	Lokaal starten, root openen	Pagina en inhoud laden	OK	GET / 200, content.json 200; A	–	Geen	Hoog
T02	Navigatie en hash-routes	Elke route toont de juiste pagina	OK: 7 menulinks, terugknop en 102 routes. Een onbekende hash toont Home, maar de URL blijft staan	NL desktop en mobiel, EN desktop: 0 foute routes, 0 kapotte interne links, geen horizontale overflow	–	Geen; onbekende hash eventueel naar #top herschrijven	Hoog
T03	NL/EN-switch	Inhoud wisselt, keuze blijft bewaard	OK: content.en.json geladen, zelfde pagina blijft open, EN blijft na herladen, terug naar NL werkt	lang=en; B, F	–	Geen	Hoog
T04	Volledigheid EN	Ook bediening in het Engels	Themamenu en enkele schermlezerlabels (Hoofdmenu, Tekstgrootte, Taal, Thema) blijven Nederlands	C; uitgelezen aria-labels	P2	Deze teksten mee vertalen	Hoog
T05	Keuze DE of FR	Melding "Vertaalde versie volgt"	Vlag wordt Duits, inhoud blijft Nederlands en de melding is onzichtbaar omdat het menu direct sluit. FR niet apart geklikt	D; melding staat aan, menu is dicht	P2	Menu open houden of DE/FR verbergen	Hoog (DE), middel (FR)
T06	`content.json` laden en foutafhandeling	Juiste inhoud; nette melding bij fout	OK: vier prijzen kloppen met de JSON; bij een nagebootste 404 verschijnt "Even geduld" met e-mailadres	€27,50 / €135–265 / €19,50 / €250–400	–	Geen	Hoog
T07	EN-bestand ontbreekt (nagebootst)	Terugval naar NL, menu toont NL	Inhoud valt terug op NL, maar het menu blijft EN aangeven	404 op `content.en.json`: `lang=nl`, gekozen=`en`	P3	Menukeuze mee terugzetten	Hoog
T08	`llms.txt` bereikbaar en gelijk aan bron	200 en gelijk aan generatoruitvoer	OK: 41.592 bytes, byte-identiek. De footerlink verschijnt pas na scrollen	200 `text/plain`; `cmp` op een tijdelijke kopie	–	Geen	Hoog
T09	`llms.txt` dekt de routes	Alle links geldig en relevante pagina's genoemd	90 ankers bestaan allemaal. Er ontbreken 12 detailroutes: 4 stappen, 4 tarieven, 4 voorbeelden. Alleen Nederlands	Vergelijking met de 102 routes	P3	Beslissen of detailroutes erin horen	Hoog
T10	Domein in `llms.txt`	Past bij deze variant	CHECK: alle paginalinks wijzen naar `datalabcoach.nl` (hoofdbron), niet naar `dlc-4-ag2.bbss.pro`. Kan bewust zijn	`generate-llms.py`, variabele `site`	P2	Bevestigen welk domein bedoeld is	Middel
T11	Walk test als agent: `AGENTS.md` → `CONTEXT.md` → `STATUS.md`	De actuele stage is eenduidig te vinden	Niet geslaagd: `CONTEXT.md` verwijst naar `STATUS.md`, maar daar staat geen actuele stage	Zoeken op "stage" en "fase" in `STATUS.md`: niets	P1	Bovenaan `STATUS.md` een regel "Actuele stage: …" zetten	Hoog
T12	Documentatie klopt met de stand	Geen verouderde informatie	`SPEC.md`, `README.md` en `STATUS.md` noemen EN nog deels Nederlands, terwijl de inhoud vertaald is. `STATUS.md` heeft ook ronde 48 nog open, hoewel die in `main` zit	Vrijwel geen identieke langere teksten tussen NL en EN; commit "Ronde 48 … (#48)"	P2	Documentatie bijwerken	Hoog
Walk test als bezoeker: geslaagd. Op mobiel kom je via het menu bij Aanpak en daarna bij "Gratis intake" (screenshot E). Dit zijn de vier klantstappen, niet de projectstages uit `stages/`.

CHECK: ik vond in de repo geen definitie van "walk test". T11 en de bezoekerstest zijn mijn invulling.

Niet getest: de online preview, echte telefoons of tablets, Safari en Firefox, het versturen van het contactformulier, de weergave van alle thema's en of de links op `datalabcoach.nl` live werken.

Read-only: niets gewijzigd, gecommit of gepusht; `git status` van de kopie was schoon. Testscripts en hulpprogramma's stonden buiten de repo. Alleen het screenshotoverzicht hierboven is als los bestand in deze chat en je Library gezet.
