# Poznámky Lýceum

Poznámky z predmetov 3. ročníka (DigiTrack) na Lýceu C. S. Lewisa, zoradené podľa predmetov, sprintov a týždňov. Každá téma má zhrnutie, pojmy s príkladmi, časté chyby a otázky na precvičenie.

**Stránka:** https://jakubnoskovic-stack.github.io/poznamky-lyceum/

Pri vstupe sa zadáva školský mail `@lyceum.sk`.

## Ako to funguje

- `index.html` je celá stránka. Dáta načíta z priečinka `data/`.
- `data/poznamky/` obsahuje poznámky: buď jeden súbor za predmet (pole), alebo jeden súbor za tému (`<id>.json`).
- `data/bloky/` obsahuje spojené bloky tém.
- `data/zmazane.json` je zoznam id tém, ktoré sa na stránke nemajú zobraziť.
- `node build.js` spojí všetko do `data/poznamky.json` a `data/bloky.json`, ktoré stránka číta.

Raz týždenne sa sem automaticky pridajú nové poznámky.
