#!/usr/bin/env node
// Auditní skript kvality otázek pro portál Patofyziologie (patfyza-main)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");

// Extrakce platných rhythmId z ekg_sim.js
const ekgSrc = fs.readFileSync(path.join(root, "ekg_sim.js"), "utf8");
const validRhythms = new Set([...ekgSrc.matchAll(/\bid\s*:\s*["']([a-z0-9_]+)["']/g)].map(m => m[1]));

const sandbox = { window: {}, console, Math, Object, Array, String, Number, JSON, Set, Map };
sandbox.globalThis = sandbox;
const files = ["data_core.js", "data_general.js", "data_special1.js", "data_special2.js", "data_practical.js"];
for (const f of files) {
  const code = fs.readFileSync(path.join(root, f), "utf8");
  vm.runInNewContext(code, sandbox, { filename: f });
}

const groups = [
  ["GENERAL_DETAILS", sandbox.window.GENERAL_DETAILS || {}],
  ["SPECIAL_1_DETAILS", sandbox.window.SPECIAL_1_DETAILS || {}],
  ["SPECIAL_2_DETAILS", sandbox.window.SPECIAL_2_DETAILS || {}],
  ["PRACTICAL_DETAILS", sandbox.window.PRACTICAL_DETAILS || {}]
];

let totalWarnings = 0;
const issues = [];

console.log(`Platné EKG rytmy (${validRhythms.size}): ${[...validRhythms].join(", ")}\n`);

for (const [name, obj] of groups) {
  const entries = Object.entries(obj);
  let mcq = 0, typeIn = 0, pos = [0, 0, 0, 0], otherPos = 0;
  let longest = 0, mcqLenOk = 0;
  let ekgQuiz = 0, ekgStudy = 0, additionalCount = 0;
  let longTypeIn = 0;

  for (const [id, v] of entries) {
    if (v.additionalInfo && String(v.additionalInfo).trim().length > 0) additionalCount++;
    if (Array.isArray(v.ekgDemos)) {
      for (const d of v.ekgDemos) {
        const rid = (d.config && d.config.rhythmType) || d.rhythmType || d.rhythmId;
        if (rid && validRhythms.has(rid)) ekgStudy++;
        else {
          totalWarnings++;
          issues.push(`[${name}] ${id}: neplatný ekgDemos rhythmId "${rid}"`);
        }
      }
    }
    const quiz = Array.isArray(v.quiz) ? v.quiz : [];
    for (let qi = 0; qi < quiz.length; qi++) {
      const q = quiz[qi];
      if (q.ekgConfig) {
        const rid = q.ekgConfig.rhythmType;
        if (rid && validRhythms.has(rid)) ekgQuiz++;
        else {
          totalWarnings++;
          issues.push(`[${name}] ${id}_q${qi}: neplatný ekgConfig rhythmType "${rid}"`);
        }
      }
      if (q.type === "type-in") {
        typeIn++;
        const list = Array.isArray(q.correct) ? q.correct : [q.correct];
        const first = String(list[0] || "").trim();
        if (!first) {
          totalWarnings++;
          issues.push(`[${name}] ${id}_q${qi}: prázdná type-in odpověď`);
        } else if (first.split(/\s+/).length > 2) {
          longTypeIn++;
          issues.push(`[${name}] ${id}_q${qi}: type-in má více než 2 slova ("${first}")`);
        }
      } else if (Array.isArray(q.options)) {
        mcq++;
        if (q.correct >= 0 && q.correct <= 3) pos[q.correct]++;
        else otherPos++;
        if (q.correct >= 0 && q.correct < q.options.length) {
          mcqLenOk++;
          const lens = q.options.map(o => String(o).trim().length);
          const maxL = Math.max(...lens);
          if (lens[q.correct] === maxL && lens.filter(l => l === maxL).length === 1) longest++;
        }
      }
    }
  }

  const longestPct = mcqLenOk ? ((100 * longest) / mcqLenOk).toFixed(1) : "0.0";
  console.log(`=== ${name} (${entries.length} témat) ===`);
  console.log(`  Doplňující podrobnosti: ${additionalCount}/${entries.length}`);
  console.log(`  EKG: výklad=${ekgStudy}, kvíz=${ekgQuiz}`);
  console.log(`  Kvíz: MCQ=${mcq}, type-in=${typeIn} (nad 2 slova: ${longTypeIn})`);
  console.log(`  Pozice MCQ A/B/C/D: ${pos.join(" / ")}${otherPos ? ` (jiné: ${otherPos})` : ""}`);
  console.log(`  MCQ striktně nejdelší správná: ${longest}/${mcqLenOk} (${longestPct}%)\n`);
}

if (issues.length > 0) {
  console.log(`Nalezené připomínky (${issues.length}):`);
  for (const line of issues.slice(0, 30)) console.log("  -", line);
  if (issues.length > 30) console.log(`  ... a dalších ${issues.length - 30}`);
} else {
  console.log("Žádné strukturální chyby nenalezeny.");
}
process.exit(totalWarnings > 0 ? 1 : 0);
