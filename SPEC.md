# SPEC — datalabcoach contentcontract (dlc-4-ag2)

- `content.json` is de enige bron. Sleutels: siteSettings, homePage,
  services (6), glossary (34), processSteps (4), pricingTiers (4),
  assistantExamples, assistantTools (4), stackGroups (6),
  freeVsPaid, stackTools (42).
- `content.en.json` heeft dezelfde sleutels en aantallen en is de
  Engelse variant. Stand 24 dec 2026: homePage, processSteps,
  pricingTiers en siteSettings zijn vertaald; services, glossary,
  assistantExamples, assistantTools, stackGroups, freeVsPaid en
  stackTools zijn nog Nederlands. EN afmaken is een aparte ronde.
- `index.html` rendert alles uit de gekozen content (fetch), geen
  copy hardcoded in secties. Bekende uitzondering: formulierlabels
  staan nog hardcoded in het Nederlands in index.html.
  Hash-routes, één scherm tegelijk. Passend schalen vanaf 768px
  (tablet/desktop); op mobiel (<768px) geen schaling maar normaal
  verticaal scrollen op leesbare tekstgrootte, zonder horizontale
  overflow.
- Tekstband vast onderaan boven de footer, woorden aanklikbaar.
  Alle technische termen en tools aanklikbaar naar hun
  uitlegpagina als die info op de site staat.
- Thema's: licht, grijs (lichtgrijs vlak, ook contact/mensentaal),
  warm, omgekeerd, AI. Tekst op het bandvlak gebruikt band-kleuren
  met voldoende contrast (minimaal 4,5:1 voor gewone tekst).
- Taal- en themamenu: handlers eenmalig buiten renderSite
  registreren; ArrowDown/ArrowUp/Home/End/Escape werken, Escape
  zet de focus terug op de menuknop.
- Links naar llms.txt zijn relatief (`./llms.txt`), zodat een
  subpath zoals GitHub Pages /dlc-4-ag2/ ook werkt.
- `llms.txt` wordt gegenereerd uit content.json, nooit handmatig.
- noindex blijft aan tot Ben "openbaar" zegt.
- Prijzen incl. btw zoals in content.json; niets verzinnen:
  Kickstart €27,50, Boost €135–265, Op afstand €19,50,
  CMS·CRM €250–400. Naam exact: BENjamin Smit van BenBuilds Solutions.
- Zichtbare scrollbalk met rode/accent greep aan de rechterrand.
