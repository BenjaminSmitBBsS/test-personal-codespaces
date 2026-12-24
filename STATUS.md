# STATUS — dlc-4-ag2, Antigravity-variant van datalabcoach

Laatst bijgewerkt: 24 december 2026, ronde 48 header alle formaten

## Stand
- Hoofdbron/live blijft `datalabcoach` variant 004
  (datalabcoach.nl, noindex). Deze repo is de Antigravity-variant
  met preview op dlc-4-ag2.bbss.pro (Cloudflare Pages Direct
  Upload, geen GitHub-koppeling, noindex). `dlc2` is een aparte
  ICM-testworkspace; Bens datalab.bbss.pro blijft ongemoeid.
- Audit 24 dec tegen 004 (main dcf4b2d): content.json en llms.txt
  byte-identiek (6 diensten, 34 termen, 42 tools, 4 tarieven,
  prijzen €27,50 / €135–265 / €19,50 / €250–400 incl. btw).
  Index liep achter op grijs, desktop-fit en compact contact.
- Ben koos ronde 1 optie A: eerst veilig + gelijk aan 004,
  EN daarna afmaken. Extra meegenomen op Bens aanwijzing:
  mobiel geen fitView, taal-/themamenu-bug, llms.txt relatief,
  contrast en toetsenbord in de menu's.
- Ronde 1 staat klaar in een branch/PR voor Bens squash-merge.
  Nog niets geupload naar de preview; upload alleen op Bens go,
  daarna live controleren (desktop, tablet, mobiel, thema's).

## Wat ronde 1 doet
- [x] Docs van dlc2-identiteit naar dlc-4-ag2 herschreven
- [x] deploy-pages.mjs naar project dlc-4-ag2 + domein
      dlc-4-ag2.bbss.pro, content.en.json mee, harde poort
      DEPLOY_GO=ja (zonder go stopt het script, getest)
- [x] Grijs thema licht, bandvlak contrastveilig, formulier-
      toelichting op band-muted
- [x] Compacte CSS uit 004; passend schalen vanaf 768px,
      mobiel normaal scrollen zonder horizontale overflow
- [x] Menu-handlers eenmalig buiten renderSite; pijltjestoetsen,
      Home/End en Escape werken, focus terug op de menuknop
- [x] llms.txt-links relatief (./llms.txt)
- [x] EN-switch behouden

## Controle ronde 1
- JS-syntax ok, content.json/content.en.json geldig (6/34/42),
  llms.txt opnieuw genereren geeft geen verschil.
- Lokale DOM-test (jsdom) alles pass: routes top/werk/assistent/
  mensentaal/aanpak/tarief/contact/stack met inhoud, mobiel geen
  transform op Stack, tekstbandklik N8N naar #tool-n8n, taalmenu
  opent opnieuw na EN- en NL-switch, themamenu idem,
  ArrowDown/Escape met focus, llms-link relatief.
- Niet lokaal gerenderd gecontroleerd: echte layout op desktop/
  tablet/mobiel (geen bruikbare headless browser in deze
  omgeving). Dat gebeurt live na Bens upload-go; tot dan geen
  "gefixt op alle schermen"-claim.

## Open punten
- [x] Ronde 1 squash-gemerged naar main (91589e9) op Bens
      goedkeuring; mergen voortaan altijd squash, nooit normaal
- [x] Ronde 2 hero NL squash-gemerged (main 57adcac), live op
      GitHub Pages desktop gecontroleerd pass; Cloudflare-upload
      wacht nog op Bens aparte go
- [x] Ronde 3 squash-gemerged (main edfaf29)
- [x] Ronde 4 squash-gemerged (main a641c5d)
- [x] Ronde 5 squash-gemerged (main 0d0c07d)
- [x] Ronde 6 squash-gemerged (main dee2837)
- [x] Ronde 7 squash-gemerged (main 6b25de6)
- [x] Ronde 8 squash-gemerged (main 638ca6a)
- [x] Ronde 9 squash-gemerged (main ec9a03f)
- [x] Ronde 10 squash-gemerged (main 5656864)
- [x] Ronde 11 squash-gemerged (main bdec3db)
- [x] Ronde 12 squash-gemerged (main 8e2dfd9)
- [x] Ronde 13 squash-gemerged (main 2c64e75)
- [x] Ronde 14 squash-gemerged (main ca7b613)
- [x] Ronde 15 squash-gemerged (main 81913ab), live gemeten
      geen overlap op Assistent en Mensentaal
- [x] Ronde 16 squash-gemerged (main 0b6ba6a)
- [x] Ronde 17 squash-gemerged (main 370e23a)
- [x] Ronde 18 squash-gemerged (main 4d4aee2), live gemeten
- [x] Ronde 19 squash-gemerged (main 7d08b47)
- [x] Ronde 20 squash-gemerged (main e06423f)
- [x] Ronde 21 squash-gemerged (main b7046b7)
- [x] Ronde 22 squash-gemerged (main f8c3691)
- [x] Ronde 23 squash-gemerged (main da54d5e)
- [x] Ronde 24 squash-gemerged (main 7400192)
- [x] Ronde 25 squash-gemerged (main d5da3ab)
- [x] Ronde 26 squash-gemerged (main 3ac1ed2)
- [x] Ronde 27 squash-gemerged (main 081a4af)
- [x] Ronde 28 squash-gemerged (main 31ac85c)
- [x] Ronde 29 squash-gemerged (main adaa212)
- [x] Ronde 30 squash-gemerged (main 01e1d96)
- [x] Ronde 31 squash-gemerged (main 7f1a6e6)
- [x] Ronde 32 squash-gemerged (main bb755b9)
- [x] Ronde 33 squash-gemerged (main 5d9ce61)
- [x] Ronde 34 squash-gemerged (main a5a3c88)
- [x] Ronde 35 squash-gemerged (main 6440591)
- [x] Ronde 36 squash-gemerged (main b761f80)
- [x] Ronde 37 squash-gemerged (main 5043653)
- [x] Ronde 38 squash-gemerged (main cb5df92)
- [x] Ronde 39 squash-gemerged (main b6cd8f1)
- [x] Ronde 40 squash-gemerged (main 2cf11d8)
- [x] Ronde 41 squash-gemerged (main 54e517d)
- [x] Ronde 42 squash-gemerged (main 0de74d9)
- [x] Ronde 43 squash-gemerged (main 6d0000f)
- [x] Upload Cloudflare 24 dec 2026 op Bens go (deployment 715127d8), live byte-identiek gecontroleerd
- [x] Ronde 45 squash-gemerged (main af74c82) en geupload
- [x] Ronde 46+47 squash-gemerged en geupload
- [ ] Ronde 48: header alle formaten; PR, Ben akkoord
- [ ] EN afmaken: services, glossary, assistantExamples,
      assistantTools, stackGroups, freeVsPaid en stackTools in
      content.en.json zijn nog Nederlands; formulierlabels en
      knop "Persoonlijke assistent" hardcoded Nederlands
- [ ] Repo is publiek en GitHub Pages beweegt mee met main;
      privé maken / Pages uitzetten is Bens instellingskeuze
- [x] Werk-contrast in Grijs gemeten (3,88:1) en in ronde 3
      verhoogd via donkerder muted; placeholders idem
- [ ] Achterstand op hoofdbron per ronde opnieuw controleren;
      deze variant loopt niet automatisch mee met live-fixes

## Harde regels
- Niet deployen/uploaden zonder Bens expliciete go.
- Eén bouwer tegelijk; geen parallel werk met de hoofdbron-chat.
- noindex blijft aan tot Ben "openbaar" zegt.
- Nederlandse commits, Ben merget squash-only.

## Ronde 3 — mobiel, tablet/desktop en contrast (24 dec 2026)
- Bens Chrome-meting op main 57adcac (GitHub Pages): mobiel
  termenindex Mensentaal in kolom van 7,3px, pagina 22.285px hoog;
  tablet/desktop fitView schaalde Mensentaal/Stack/Werk naar
  6,4-8,9px met horizontale overflow; Grijs intro/kaarttekst Werk
  3,88:1 en placeholders 1,23:1. Menu's, toetsenbord, llms-links,
  N8N-klik, 90 routes NL+EN en deploy-poort waren in orde.
- Fix: indexlabel + termenindex grid-column 1/-1; fitView schaalt
  werk/mensentaal/stack nooit meer (normaal scrollen op leesbare
  grootte, alle breedtes); ereader muted/band-muted #1B1916
  (4,69:1 op bg, 5,92:1 op band); placeholders expliciet muted
  met opacity 1.
- Nog niet geupload naar Cloudflare; eerst Bens Chrome-check na
  merge, upload alleen op zijn aparte go.

## Ronde 4 — twee restpunten (24 dec 2026)
- Mensentaal-index omschrijvingen + label in Licht 2,55:1
  (--muted op donker bandvlak) -> --band-muted, alleen binnen
  .gloss zodat Stack-pagina muted houdt. Licht nu 6,82:1,
  andere thema's 5,92-7,46:1.
- Contact horizontale overflow tablet/desktop (scrollWidth
  1.033/1.704px) door fitView-schaling; tarief-intro desktop
  schaalde naar 10,46px. Contact en tarief schalen nu ook nooit
  meer: normaal scrollen. Alleen assistent, aanpak en detail-
  pagina's houden de korte-pagina-fit.
- Niet geupload naar Cloudflare; wacht op Bens go na Chrome-check.

## Ronde 5 — band-stijl voor 01/02/04/05 (24 dec 2026)
- Werk, Assistent, Aanpak en Tarief krijgen dezelfde band-vlak
  opzet als Mensentaal: --band over volle breedte, inhoud op
  max-breedte met dezelfde padding, --band-fg/--band-muted tekst,
  --band-line lijnen, koppen op --fs-h2. Content, routes en links
  ongewijzigd; alleen CSS in index.html.
- Nieuw --band-accent per thema voor accenten/links op bandvlak
  (Licht #E87A45 = 6,11:1, was accent 3,39:1). Alle tekst op
  bandvlak nu >= 4,5:1 in Licht/Grijs/Warm/Donker/AI:
  band-fg 6,46-18,78, band-muted 5,92-7,46, band-accent
  5,08-14,99. Mensentaal-index band-muted was al ronde 4.
- fitView schaalt nu geen enkele hoofdpagina meer (assistent en
  aanpak erbij); alleen detailpagina's houden de korte-fit.
  Normaal scrollen op leesbare grootte, geen hover-translate
  op Werk (overflow-risico).
- Niet geupload naar Cloudflare; wacht op Bens go na Chrome-check
  op 375x667, 820x1180 en 1440x900 (scrollWidth <= clientWidth).

## Ronde 6 — blokkenraster zoals Mensentaal-top (24 dec 2026)
- Werk (6 diensten), Assistent (4 voorbeelden), Aanpak (4 stappen,
  genummerd, bestaande volgorde) en Tarief (4 tarieven met prijs en
  uitleg per blok) in hetzelfde raster als de 6 uitgelichte
  begrippen op Mensentaal: desktop label/kop/intro links sticky,
  rechts max 3 blokken; tablet (<=980px) intro boven 2 blokken;
  mobiel (<=640px) 1 blok per rij. Gap 14px, padding 16/12px,
  border band-line, radius 14px, kop 1,6rem, tekst 0,95rem.
- Assistent-tools blijven aparte groep eronder over volle breedte,
  met logo, links en contactknop in de note. Echt aantal items,
  geen opvulblokken of extra index, niets geschrapt. Mensentaal
  en Contact ongemoeid, kleuren/achtergrond ronde 5 behouden.
- Alleen CSS in index.html. Niet gemerged of geupload; wacht op
  Bens akkoord en Chrome-check 1440x900/820x1180/375x667.

## Ronde 7 — assistentblokken aanklikbaar (24 dec 2026)
- De 4 voorbeeldblokken op Assistent zijn nu hele-blok links
  (met "Meer uitleg ->") naar nieuwe detailpagina's
  #voorbeeld-aanvragen-opvangen, #voorbeeld-agenda-en-opvolging,
  #voorbeeld-administratie-klaarzetten en
  #voorbeeld-dagstart-in-een-bericht, in dezelfde detailopzet
  als dienstpagina's: kop, intro, 3 blokken (wat er gebeurt /
  jij houdt de regie / wat je nodig hebt), logo, teruglink en
  intake-knop. Routes in VIEWS opgenomen.
- Content: slug/detailIntro/detailBlocks toegevoegd aan
  assistantExamples in content.json en content.en.json (EN nog
  Nederlands, zoals de voorbeelden al waren; EN afmaken blijft
  aparte ronde). llms.txt opnieuw genereren geeft geen verschil.
- Niet gemerged of geupload; wacht op Bens akkoord.

## Ronde 8 — aanpak-stappen aanklikbaar (24 dec 2026)
- De 4 stappen op Aanpak zijn hele-blok links (nummer, badge,
  kop, tekst, "Meer uitleg ->"), zelfde uitstraling op mobiel,
  tablet en desktop als de assistentblokken, naar nieuwe
  detailpagina's #stap-gratis-intake, #stap-samen-doen,
  #stap-checklist en #stap-zelf-door: kop, intro, 3 blokken,
  logo, teruglink, link naar volgende stap en intake-knop.
- slug/detailIntro/detailBlocks aan processSteps in content.json
  (NL) en content.en.json (EN, stappen waren al vertaald).
  llms.txt opnieuw genereren geeft geen verschil.
- Niet gemerged of geupload; wacht op Bens akkoord.

## Ronde 9 — tariefblokken aanklikbaar (24 dec 2026)
- De 4 tariefblokken zijn hele-blok links (naam, format, tekst,
  highlights, prijs, "Meer uitleg ->"), zelfde uitstraling op
  mobiel/tablet/desktop, naar #tarief-kickstart,
  #tarief-boost-traject, #tarief-op-afstand en #tarief-cms-crm:
  kop, intro, 3 blokken (voor wie / wat je krijgt / prijs en
  stoppen), logo, teruglink en intake-knop. Prijzen exact
  ongewijzigd incl. btw.
- detailIntro/detailBlocks aan pricingTiers in beide JSON's
  (NL+EN); lege EN-highlights meteen gevuld met vertaling.
  llms.txt opnieuw genereren geeft geen verschil.
- Niet gemerged of geupload; wacht op Bens akkoord.

## Ronde 10 — mensentaal-begrippen als blokken (24 dec 2026)
- De 6 uitgelichte begrippen bovenaan Mensentaal zijn nu echte
  blokken zoals op Werk/Assistent/Aanpak/Tarief, ook op mobiel
  (1 per rij): hele-blok link naar de termpagina, zichtbare
  band-rand (was faint --line), kop 1,6rem, plainName-label,
  uitleg en "Meer uitleg ->", hover in band-accent.
- Alleen index.html (render + CSS), geen contentwijziging.
  Termenindex onderaan ongemoeid.
- Niet gemerged of geupload; wacht op Bens akkoord.

## Ronde 11 — gereedschappen aanklikbaar (24 dec 2026)
- De 4 gereedschappen op Assistent (n8n, Composio, Make.com,
  Zapier) zijn nu blokken zoals de rest (desktop/tablet 2 naast
  elkaar, mobiel 1 per rij) en als geheel aanklikbaar naar hun
  toolpagina via stretched link op "Meer uitleg".
- Links in de tekst (workflows, server, ...) en "Officiele
  website" blijven los aanklikbaar via position+z-index boven
  de stretched link. Alleen index.html.
- Niet gemerged of geupload; wacht op Bens akkoord.

## Ronde 12 — logo-gedrag + hamburgermenu (24 dec 2026)
- Bezoeklogica: localStorage dlc-visit {date YYYY-MM-DD,
  visitCount} + sessionStorage-vlag; navigeren binnen een
  bezoek telt niet opnieuw, nieuwe dag reset naar 1.
- Logo: op Home bovenaan -> Contact; voorbij hero/bovengedeelte
  (kop onder header) -> soepel naar boven (reduced-motion
  gerespecteerd, scroll in #app); andere pagina's bovenaan ->
  Home bij 1e bezoek van de dag, Contact vanaf 2e bezoek.
  href/aria-label dynamisch: Naar contact / Terug naar boven /
  Naar home. Listeners eenmalig buiten renderSite.
- Mobiel (<=720px): hamburgermenu i.p.v. horizontale navrij,
  Home als vaste laatste link onderin; sluiten via link,
  buitenklik of Escape. Desktop ongewijzigd.
- Alleen index.html. Niet gemerged of geupload; wacht op akkoord.

## Ronde 13 — mensentaal zonder onderstreping (24 dec 2026)
- Bens screenshot: alle tekst in de 6 mensentaal-blokken was
  onderstreept omdat het hele blok een link is en de algemene
  termlink-stijl doorwerkte. Nu text-decoration:none op a.term
  en kinderen; hover/rand/Meer uitleg-kleur ongewijzigd.
- Alleen index.html. Niet gemerged of geupload; wacht op akkoord.

## Ronde 14 — termenindex rechts (24 dec 2026)
- Bens screenshot (Firefox desktop): termenindex liep volle
  breedte door de sticky kop links heen bij scrollen.
- Desktop >980px: label + index in rechterkolom (5/-1) onder
  de 6 blokken, index 3 kolommen. Tablet/mobiel ongewijzigd
  volle breedte (kop daar niet sticky).
- Alleen index.html. Niet gemerged of geupload; wacht op akkoord.

## Ronde 15 — assistent rechts (24 dec 2026)
- Bens screenshots EN: 02 Assistent en 03 Mensentaal liepen
  door elkaar; 01/04/05 goed, niets aan doen.
- Zelfde oorzaak als ronde 14: label + gereedschappen + note
  volle breedte onder sticky kop. Desktop >980px nu rechter-
  kolom 5/-1 onder de voorbeeldblokken. Tablet/mobiel gelijk.
- Alleen index.html. Niet gemerged of geupload; wacht op akkoord.

## Ronde 16 — tarief 4 naast elkaar (24 dec 2026)
- Ben: op elke desktop/laptop de 4 tariefblokken naast elkaar
  (was 3+1 in rechterkolom).
- Desktop >980px: fare volle breedte, 4 kolommen; kop erboven
  niet sticky (anders overlap eerste blok). Note volle breedte.
  Tablet 2, mobiel 1 ongewijzigd. Prijzen exact ongewijzigd.
- Alleen index.html. Niet gemerged of geupload; wacht op akkoord.

## Ronde 17 — witruimte kop (24 dec 2026)
- Ben: onder 'slaapt.' meer witruimte naar 'Jij blijft de baas.'
- Tweede zin (em) in sectiekoppen als blok met margin-top .22em,
  alle pagina's gelijk. Alleen index.html.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 18 — assistent 90vh (24 dec 2026)
- Ben: alleen deze pagina; linkerkant op elke desktop 90vh,
  alle tekst leesbaar in een scherm; rechts blokken in
  2 kolommen zoals gereedschappen eronder.
- Kop hoogte min(90vh, scherm min header/band), verticaal
  gecentreerd, kopgrootte hoogtebewust, intro compacter.
  Voorbeeldblokken 2 kolommen. Tablet/mobiel ongewijzigd.
- Alleen index.html. Niet gemerged of geupload; wacht op akkoord.

## Ronde 19 — menu hernoemen (24 dec 2026)
- Ben: 01 Werk wordt Leer (EN Learn), 03 Mensentaal wordt
  Jargon (ook EN). Routes/hrefs ongewijzigd (#werk, #mensentaal).
- Nav + eyebrows in beide JSON's, termlabel in index.html.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 20 — Zelf verder (24 dec 2026)
- Ben: 'Zelf door' op 2 plekken vervangen door 'Zelf verder'
  (aanpak-blok + stapkop, zelfde titelveld). Slug/route
  #stap-zelf-door ongewijzigd.
- Alleen content.json. Niet gemerged of geupload; wacht op akkoord.

## Ronde 21 — assistent bovenaan + Lessen (24 dec 2026)
- Ben: niet zoveel witruimte boven de assistenttekst;
  01 Leer wordt 01 Lessen (EN Lessons).
- Kop bovenaan uitgelijnd i.p.v. verticaal gecentreerd,
  label/intro links. 90vh en 2 kolommen behouden.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 22 — termenindex alfabetisch (24 dec 2026)
- Ben: termen onder Domein/Hosting/Server op alfabetische
  volgorde. Index sorteert nu op termnaam (NL); de 6
  uitgelichte blokken bovenaan ongewijzigd.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 23 — contact formulier halverwege (24 dec 2026)
- Ben: formulier mag halverwege het scherm starten, nu
  teveel witruimte links ervan.
- Desktop: tekst links 5 kolommen, feiten+formulier vanaf
  kolom 6 (midden) tot rechts. Tablet/mobiel ongewijzigd.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 24 — menu omgewisseld (24 dec 2026)
- Ben: 02 Assistent wordt 03, 03 Jargon wordt 02.
- Menuvolgorde en paginalabels omgewisseld, links gelijk.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 25 — tarief titel gecentreerd (24 dec 2026)
- Ben: op 05 de titel/hero over hele breedte gecentreerd
  in plaats van links uitgelijnd.
- Label, kop en intro gecentreerd; blokken ongewijzigd.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 26 — regelruimte kop (24 dec 2026)
- Ben: tussen 'In volgorde' en 'van pijn.' iets meer
  witruimte. Regelafstand tweede kopzin ruimer (1.12),
  gelijk op alle sectiekoppen.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 27 — aanpak zoals tarief (24 dec 2026)
- Ben: pagina 4 op dezelfde manier met blokken en hero
  als pagina 5.
- Titel gecentreerd over hele breedte, 4 stappen op
  desktop naast elkaar over volle breedte.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 28 — tarief voetnoot gecentreerd (24 dec 2026)
- Ben: 'Twijfel je? Begin met de gratis intake...' net
  zoals hero-tekst over hele breedte en gecentreerd.
- Voetnoot onder tariefblokken volle breedte gecentreerd.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 29 — footer bij scrollen (24 dec 2026)
- Ben: footer niet zichtbaar in begin/hero, pas als je
  scrollt sticky; header verkleint maar blijft sticky.
- Footer verborgen bovenin, schuift in zodra #app
  scrollt; header 62 naar 46px, logo kleiner.
- Tekstband blijft altijd zichtbaar.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 30 — labels aanpak tarief weg (24 dec 2026)
- Ben: '04 — Aanpak' en '05 — Tarief' bovenin weg,
  neemt te veel ruimte in.
- Alleen die twee labels verborgen, rest ongewijzigd.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 31 — lessen hover-rand (24 dec 2026)
- Ben: bij pagina 1 moeten blokken ook oranje randje
  krijgen als je erover zweeft, zoals andere pagina's.
- Werk/Lessen-blokken hover/focus oranje rand + kop.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 32 — voetnoot + menunummers (24 dec 2026)
- Ben terecht: tarief-voetnoot stond nog smal links.
  Oorzaak: p in eerste gridkolom van de note.
- p nu grid-column 1/-1 volle breedte gecentreerd.
- Menunummers: 02 Jargon, 03 Assistent (codes omgewisseld).
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 33 — tarief-intro nieuwe regel (24 dec 2026)
- Ben: tweede zin intro op nieuwe regel, geen letterlijke br.
- Intro NL+EN met regeleinde, pre-line, breder (92ch).
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 34 — licht overal + home midden (24 dec 2026)
- Ben: bij Licht moeten 01 t/m 06 ook licht zijn,
  niet alleen home. Bandvlak Licht nu licht creme,
  donkere tekst, contrast >=4,75:1.
- Home-tekst links verticaal in het midden,
  evenveel witruimte boven als onder, zoals Engels.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 35 — korte pagina's scrollbaar (24 dec 2026)
- Ben: pagina's zonder scroll toch scrollbaar maken,
  zodat scrollen bij de zichtbare footer uitkomt;
  bovenin blijft footer verborgen.
- Elke view minimaal schermhoogte + 150px.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 36 — logo-klik op scrollpositie (24 dec 2026)
- Ben: kop-zichtbaarheid werkt niet bij sticky kop
  (Assistent/Jargon desktop) en korte pagina's
  (Contact desktop/tablet, Home mobiel).
- Nu echte scrollTop van #app: gescrold = terug
  naar boven op zelfde pagina; bovenaan normale
  actie (Home->Contact, 1e bezoek->Home,
  vanaf 2e bezoek->Contact, dagreset).
- href/aria-label dynamisch; hamburger, rasters,
  inhoud en routes ongemoeid.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 37 — tekstband rustiger na klik (24 dec 2026)
- Ben: na klik op link in tekstband blijft band
  zichtbaar doorlopen op halve snelheid; Home
  weer normaal; geen stop/verspringen.
- playbackRate 0,5 op de marquee-animatie
  (geen duration-wissel, dus geen sprong).
- Reduced-motion blijft stilstaan; links, positie,
  logo en layouts ongemoeid.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 38 — mobiele header 3 kolommen (24 dec 2026)
- Ben: <=768px links thema, midden logo+hamburger
  als een pil, rechts taal; desktop/tablet gelijk.
- Grid 1fr auto 1fr, knoppen 44px, menu's binnen
  scherm, Home onderin mobiel menu.
- Getest 375x667 + desktop/tablet in Chromium:
  18 checks pass, screenshots gemaakt.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 39 — tekstband alfabetisch (24 dec 2026)
- Marquee-woorden sorteren op label (nl) bij render.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 40 — tekstband zelf bewegen (24 dec 2026)
- JS-offset i.p.v. CSS-animatie; swipe/sleep/wheel.
- Pauze tijdens beweging, verder vanaf positie.
- Sleep >6px onderdrukt klik; geen scrollbar/overflow.
- Getest Chromium desktop+mobiel: 18 checks pass.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 41 — brekende punten Devin-audit (24 dec 2026)
- fitView uit op detailpagina's, tablet-header krimpt.
- Scrollruimte tot footer op korte routes.
- Tekstband pointer-capture, Lessen heel klikbaar,
  logo-href in scrollstand = huidige route.
- Getest Chromium: 24 checks pass.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 42 — nette punten Devin-audit (24 dec 2026)
- llms Zelf verder uit content.json, favicon inline.
- Dode code weg, accentcontrast Licht 5,22 Grijs 4,57.
- Mobiele header krimpt 62 naar 54px bij scrollen.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 43 — EN afmaken (24 dec 2026)
- Alle secties content.en.json Engels; UI-teksten
  taalafhankelijk in index.html.
- Getest Chromium desktop+mobiel: 34 checks pass.
- Niet gemerged of geupload; wacht op akkoord.

## Livegang Cloudflare (24 dec 2026)
- Op Bens go geupload naar dlc-4-ag2.bbss.pro.
- index/content/content.en/llms live byte-identiek.
- noindex blijft; datalabcoach.nl ongemoeid.

## Ronde 45 — witruimte Assistent (24 dec 2026)
- Kop beslaat alle rijen desktop, rechterkolom doorlopend.
- Gap kaarten-subkopje 421/480 naar 32px; Mensentaal 84 naar 32px.
- Getest NL+EN 4 viewports: 16 checks pass.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 46 — tekstgrootte-knop (24 dec 2026)
- -/+ met 5 standen 0/+1/+2+/+3++/++IV++ (88-125%).
- Standaard +2+, localStorage, aria-labels NL/EN.
- Header desktop/tablet, mobiel pil rechtsonder.
- Getest 3 viewports incl ++IV++ overflow: pass.
- Niet gemerged of geupload; wacht op akkoord.

## Ronde 48 — header alle formaten (24 dec 2026)
- 3 kolommen overal, nav alleen via hamburger, Home onderin.
- Bovenaan logo+hamburger menu; gescrold logo Contact.
- Getest 4 viewports: 48 checks pass.
- Niet gemerged of geupload; wacht op akkoord.
