# Regels BBs Solutions — dlc-4-ag2

- Volgorde Ben -> Mother -> ICM -> gereedschap.
- datalabcoach is hoofdbron voor live; dlc-4-ag2 is de
  Antigravity-variant met eigen preview. dlc2 is een aparte
  ICM-testworkspace. Niet parallel bouwen, één bouwer tegelijk.
- Audit eerst alleen rapport, fix pas na Bens expliciete ja.
- Cloudflare is basis/preview, GitHub alleen backup/bron.
  Geen automatische deploy bij een commit.
- Deploy/upload alleen na Bens go, daarna live controleren.
- Geen secrets in chat, repo of screenshots. .gitignore bewaakt dit.
- content.json enige bron; content.en.json Engelse variant;
  llms.txt alleen genereren.
- Nederlandse commits, nooit pushen met falende tests.
  Ben merget squash-only.
- Preview before execute.
