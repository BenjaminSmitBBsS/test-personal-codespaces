#!/usr/bin/env python3
"""Genereer llms.txt uit content.json (enige bron)."""
import json, pathlib
base = pathlib.Path(__file__).parent
c = json.loads((base / "content.json").read_text(encoding="utf-8"))
site = "https://datalabcoach.nl"

lines = [
"# datalabcoach.nl",
"",
"> 1-op-1 coaching om zelf je website, hosting, CMS en persoonlijke AI-assistent te bouwen en te beheren. Doe het zelf, ik zit ernaast. Geen bureau en geen verplicht abonnement: accounts, code en kennis blijven van de klant. Coach: BENjamin Smit van BenBuilds Solutions. Start met een gratis intake van 20 minuten via info@datalabcoach.nl.",
"",
"Deze tekst is de kale versie voor AI-assistenten en taalmodellen. De menselijke versie staat op de Stack-pagina van de website; elke tool hieronder heeft ook een eigen uitlegpagina op de site (submenu onder Stack, niet in het hoofdmenu). De site staat op " + site + " (nog noindex tot de officiële opening).",
"",
"## Pagina's",
"",
f"- [Home]({site}/#top): Je kunt het zelf. Ik zorg dat het live komt.",
f"- [Werk]({site}/#werk): Zes dingen die je leert, in volgorde van pijn: domein en DNS, eigen VPS, GitHub en Cloudflare, WordPress en Crocoblock, Divi en Astra, headless Astro en Payload CMS.",
f"- [Assistent]({site}/#assistent): Een persoonlijke assistent die nooit slaapt, jij blijft de baas. Voorbeelden: aanvragen opvangen, agenda en opvolging, administratie klaarzetten, dagstart in één bericht. Tools: n8n, Composio, Make.com, Zapier.",
f"- [Mensentaal]({site}/#mensentaal): Dure woorden, gewone dingen. DIY, DNS, VPS, CMS, CRM en headless uitgelegd zonder jargon.",
f"- [Aanpak]({site}/#aanpak): Gratis intake (20 min), samen doen met scherm delen, checklist, zelf verder.",
f"- [Tarief]({site}/#tarief): Eerst helderheid, dan één vast bedrag. Kickstart-sessie, Boost-traject, begeleiding op afstand en CMS/CRM-uitbreiding. Prijzen incl. btw: Kickstart € 27,50, Boost-traject € 135–265, Op afstand € 19,50, CMS · CRM € 250–400. Het exacte bedrag wordt vooraf afgesproken na de gratis intake.",
f"- [Contact]({site}/#contact): Vertel in twee zinnen waar je vastloopt. E-mail: info@datalabcoach.nl. Reactie binnen 1 werkdag, online 1-op-1.",
f"- [Stack]({site}/#stack): De hele stack, wat gratis is, waar de kosten zitten en hoe het wordt aangeleerd. Alleen via de footer en de klikbare tekstband, niet in het hoofdmenu.",
"",
"## Dienstpagina's (submenu onder Werk)",
"",
"Elk van de zes Werk-onderdelen heeft een eigen pagina met superduidelijke uitleg: wat het is, wat we samen doen, de technische termen in gewone taal, wat de klant eraan heeft en wat gratis of betaald is. Technische woorden linken op de site naar de toolpagina's hieronder.",
"",
]
for sv in sorted(c["services"], key=lambda x: x["order"]):
    blocks = " ".join(f"{b['title']}: {b['text']}" for b in sv["detailBlocks"])
    lines.append(f"- [{sv['code']} {sv['title']}]({site}/#dienst-{sv['slug']}): {sv['detailIntro']} {blocks}")
lines += [
"",
"## Stack-pagina's (submenu onder Stack)",
"",
"Elke link gaat naar een eigen uitlegpagina op de site: wat het is in gewone taal, wat de klant eraan heeft, gratis of betaald, en hoe het samen wordt aangeleerd.",
"",
]

group = None
for t in sorted(c["stackTools"], key=lambda x: x["order"]):
    if t["group"] != group:
        group = t["group"]
        lines += [f"### {group}", ""]
    official = "; ".join(f"[{l['label']}]({l['url']})" for l in t.get("officialLinks", [])) or "eigen bouw, geen officiële website"
    lines.append(f"- [{t['name']}]({site}/#tool-{t['slug']}): {t['plainName']}. {t['what']} Voor de klant: {t['benefit']} Kosten: {t['cost']} Samen leren: {t['learn']} Officiële website: {official}.")
lines += ["", "## Termen in mensentaal (submenu onder Mensentaal)", ""]
for g in sorted(c["glossary"], key=lambda x: x["order"]):
    lines.append(f"- [{g['term']}]({site}/#term-{g['slug']}): {g['plainName']}. {g['summary']} {g['practicalNote']}")
lines += [
"",
"## Werkwijze en workflow",
"",
"- Eén bouwer per ronde, nooit twee AI-tools tegelijk op dezelfde repo. Eerst audit (alleen rapport), pas bouwen na akkoord van de klant.",
"- Lumo bereidt volledig voor, Gemini/Antigravity ontwerpt, Perplexity controleert feiten met bronnen, Muse bewaakt agenda, e-mail, kosten en controle, Muse Code bouwt in de repo. De klant keurt goed en beslist.",
"- Elke website of tool krijgt een eigen GitHub-repo met versiebeheer; wijzigingen zijn zichtbaar en terug te draaien.",
"- Kostenbewust: abonnementen worden geroteerd en gestopt zodra ze niets meer opleveren (Vibe, Cline en Devin zijn bewust gestopt of afgebouwd). Basis: Lumo AI en Gemini via Google Workspace, aangevuld met goedkope of gratis tools.",
"- Accounts staan op naam van de klant. Geen lock-in: code, inhoud en kennis blijven van de klant.",
"",
"## Wat gratis is en waar de kosten zitten",
"",
"- Gratis of open source: GitHub-basis, VS Code, WordPress, Payload CMS, Astro, Next.js, Coolify, CloudPanel, Cloudflare-basis voor DNS en Pages, n8n op een eigen server, Obsidian, basisversies van de meeste AI-tools.",
"- Meestal betaald: domeinnaam, VPS of hosting, premium licenties zoals Crocoblock en Divi, Make.com/Zapier/Composio zodra het gebruik groeit, betaalde AI-abonnementen.",
"- Bij datalabcoach: gratis intake van 20 minuten, daarna één vast bedrag dat vooraf wordt afgesproken. Geen verplicht abonnement; begeleiding stopt automatisch en verlengt nooit vanzelf.",
"",
"## Zo wordt het aangeleerd",
"",
"1. Gratis intake van 20 minuten: wat wil je bouwen, wat heb je al, waar loop je vast?",
"2. Samen doen: live 1-op-1 met scherm delen, op het eigen project van de klant. De klant klikt en kiest; de coach legt uit waar en vooral waarom.",
"3. Checklist: na afloop zwart op wit wat af is en wat nog moet.",
f"4. {c['processSteps'][3]['title']}: accounts, code en kennis blijven bij de klant. Geschikt voor mensen zonder technische kennis en voor mensen die juist dieper de techniek in willen.",
"",
"## Contact",
"",
"- E-mail: info@datalabcoach.nl",
"- Vorm: online, 1-op-1, met scherm delen",
"- Eerste stap: gratis intake van 20 minuten",
"- Reactietijd: binnen 1 werkdag",
"",
]
(base / "llms.txt").write_text("\n".join(lines), encoding="utf-8")
print("llms.txt", (base / "llms.txt").stat().st_size, "bytes")
