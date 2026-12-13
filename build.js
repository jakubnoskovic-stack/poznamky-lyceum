// Spojí všetky súbory z data/poznamky a data/bloky do data/poznamky.json a data/bloky.json.
// Súbor môže obsahovať jednu poznámku (objekt) alebo viac (pole). Pri rovnakom id vyhrá súbor <id>.json.
// Poznámky, ktorých id je v data/zmazane.json, sa vynechajú.
// Spustenie: node build.js
const fs = require("fs");
const path = require("path");

const zmazane = new Set(
  fs.existsSync("data/zmazane.json") ? JSON.parse(fs.readFileSync("data/zmazane.json", "utf8")) : []
);

function spoj(priecinok, vystup) {
  const subory = fs.readdirSync(priecinok).filter(f => f.endsWith(".json")).sort();
  const podId = new Map();
  // najprv súbory s viacerými poznámkami (pole), potom samostatné <id>.json, aby mali prednosť
  const zoznamy = [], samostatne = [];
  for (const f of subory) {
    const data = JSON.parse(fs.readFileSync(path.join(priecinok, f), "utf8"));
    (Array.isArray(data) ? zoznamy : samostatne).push(...(Array.isArray(data) ? data : [data]));
  }
  for (const n of [...zoznamy, ...samostatne]) {
    if (!n || !n.id) throw new Error("Poznámka bez id v priečinku " + priecinok);
    podId.set(n.id, n);
  }
  const vysledok = [...podId.values()].filter(n => !zmazane.has(n.id));
  fs.writeFileSync(vystup, JSON.stringify(vysledok));
  console.log(vystup + ": " + vysledok.length);
}

spoj("data/poznamky", "data/poznamky.json");
spoj("data/bloky", "data/bloky.json");
