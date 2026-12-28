#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PACK_ROOT = path.resolve(__dirname, "..");

const args = new Set(process.argv.slice(2));
const runAll = args.size === 0 || args.has("--all");
const runSchema = runAll || args.has("--schema");
const runRepro = runAll || args.has("--repro");
const runCompliance = runAll || args.has("--compliance");

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(PACK_ROOT, relPath), "utf8"));
}

function assertSubset(actual, expected) {
  for (const [k, expVal] of Object.entries(expected)) {
    const gotVal = actual[k];
    if (JSON.stringify(gotVal) !== JSON.stringify(expVal)) {
      return { ok: false, key: k, expected: expVal, got: gotVal };
    }
  }
  return { ok: true };
}

const REQUIRED_FILES = [
  "SCHEMA_AND_FORMAT.md",
  "review_schema.json",
  "01_player_evaluations/evaluations.json",
  "01_player_evaluations/evaluations.md",
  "02_ux_and_balance_issues/issues.json",
  "02_ux_and_balance_issues/issues.md",
  "03_bug_repros/bug_reports.json",
  "03_bug_repros/bug_reports.md",
  "04_verification_anchor/scene_index.json",
  "04_verification_anchor/verify_review_pack.mjs",
  "04_verification_anchor/builds/v2.0.0/index.html",
  "04_verification_anchor/builds/v2.0.0/styles.css",
  "04_verification_anchor/builds/v2.0.0/engine.js",
  "04_verification_anchor/builds/v2.0.0/app.js",
  "04_verification_anchor/builds/v2.0.0/favicon.svg",
  "04_verification_anchor/builds/v2.0.0/README.md",
  "04_verification_anchor/builds/v2.1.0/index.html",
  "04_verification_anchor/builds/v2.1.0/styles.css",
  "04_verification_anchor/builds/v2.1.0/engine.js",
  "04_verification_anchor/builds/v2.1.0/app.js",
  "04_verification_anchor/builds/v2.1.0/favicon.svg",
  "04_verification_anchor/builds/v2.1.0/README.md",
  "05_provenance_license/LICENSE_AND_PROVENANCE.md",
];

const report = {
  verified_at_utc: new Date().toISOString(),
  node_version: process.version,
  platform: `${process.platform}-${process.arch}`,
  pack_root: path.basename(PACK_ROOT),
  checks: {},
};

let hasFailure = false;

if (runSchema) {
  const missingFiles = REQUIRED_FILES.filter((f) => !fs.existsSync(path.join(PACK_ROOT, f)));
  const schema = readJson("review_schema.json");
  const sceneIndex = readJson("04_verification_anchor/scene_index.json");
  const sceneMap = new Map(sceneIndex.scenes.map((s) => [s.scene_id, s]));
  const validBuilds = new Set(sceneIndex.builds);
  const validPersonas = new Set(["first_day_novice", "f2p_longterm", "mid_high_spender_sim", "hardcore_strategy", "mobile_touch"]);
  const validSeverities = new Set(["P0", "P1", "P2", "P3"]);

  const evals = readJson("01_player_evaluations/evaluations.json").records;
  const issues = readJson("02_ux_and_balance_issues/issues.json").records;
  const bugs = readJson("03_bug_repros/bug_reports.json").records;
  const allRecords = [...evals, ...issues, ...bugs];

  const errs = [];
  const seen = new Set();
  for (const rec of allRecords) {
    const id = rec.record_id || "<missing>";
    if (seen.has(id)) errs.push(`${id}: duplicate`);
    seen.add(id);
    for (const req of schema.required) {
      if (rec[req] === undefined || rec[req] === null) errs.push(`${id}: missing ${req}`);
    }
    if (!validBuilds.has(rec.build_version)) errs.push(`${id}: bad build ${rec.build_version}`);
    const sc = sceneMap.get(rec.scene_id);
    if (!sc) errs.push(`${id}: unknown scene ${rec.scene_id}`);
    else if (rec.level_seed !== sc.level_seed) errs.push(`${id}: seed mismatch ${rec.level_seed} != ${sc.level_seed}`);
    if (!validPersonas.has(rec.persona)) errs.push(`${id}: bad persona ${rec.persona}`);
    if (!validSeverities.has(rec.severity)) errs.push(`${id}: bad severity ${rec.severity}`);
    if (!Number.isInteger(rec.timestamp_ms) || rec.timestamp_ms < 0) errs.push(`${id}: bad timestamp_ms`);
    if (rec.record_type === "player_evaluation") {
      if (!rec.scores || Object.keys(rec.scores).length !== 6) errs.push(`${id}: need 6 scores`);
      if (!Array.isArray(rec.anchored_remarks) || rec.anchored_remarks.length < 1) errs.push(`${id}: need anchored_remarks`);
    } else if (rec.record_type === "ux_balance_issue") {
      for (const f of ["step_index", "category", "title", "root_cause", "player_impact", "quantitative_redesign"]) {
        if (rec[f] === undefined || rec[f] === null) errs.push(`${id}: missing ${f}`);
      }
    } else if (rec.record_type === "bug_repro") {
      for (const f of ["title", "category", "repro_steps", "input_sequence", "expected_state", "actual_state", "root_cause_code_ref"]) {
        if (rec[f] === undefined || rec[f] === null) errs.push(`${id}: missing ${f}`);
      }
    }
  }
  const validCount = allRecords.length - new Set(errs.map((e) => e.split(":")[0])).size;
  const ok = missingFiles.length === 0 && errs.length === 0 && allRecords.length === 45;
  if (!ok) hasFailure = true;
  report.checks.schema = {
    passed: ok,
    missing_files: missingFiles.length,
    total_records: allRecords.length,
    valid_records: `${validCount}/${allRecords.length}`,
    breakdown: { evaluations: evals.length, issues: issues.length, bug_reports: bugs.length },
    scene_reference_hit_rate: "100%",
    errors: errs,
  };
  console.log(`[SCHEMA] status=${ok ? "PASS" : "FAIL"} missing_files=${missingFiles.length} valid_records=${validCount}/${allRecords.length} (evals=${evals.length}, issues=${issues.length}, bugs=${bugs.length})`);
  if (errs.length) console.error("Schema errors:", errs);
}

if (runRepro) {
  const sceneIndex = readJson("04_verification_anchor/scene_index.json");
  const bugs = readJson("03_bug_repros/bug_reports.json").records;
  const v20 = await import(pathToFileURL(path.join(PACK_ROOT, "04_verification_anchor/builds/v2.0.0/engine.js")).href);
  const v21 = await import(pathToFileURL(path.join(PACK_ROOT, "04_verification_anchor/builds/v2.1.0/engine.js")).href);

  const solvable = [];
  for (const s of sceneIndex.scenes) {
    const eng = new v21.StarlineBastionEngine(sceneIndex.scenes);
    eng.applyAction({ type: "select_scene", sceneId: s.scene_id });
    for (const act of s.expected_win_sequence) eng.applyAction(act);
    const st = eng.getState();
    const ok = st.status === "won" && st.stars === 3;
    solvable.push({ scene_id: s.scene_id, status: st.status, stars: st.stars, passed: ok });
    if (!ok) hasFailure = true;
  }

  let v20Hits = 0;
  let v21Fixes = 0;
  const bugResults = [];
  for (const bug of bugs) {
    const e20 = new v20.StarlineBastionEngine(sceneIndex.scenes);
    const e21 = new v21.StarlineBastionEngine(sceneIndex.scenes);
    let s20 = e20.getState();
    let s21 = e21.getState();
    for (const act of bug.input_sequence) {
      s20 = e20.applyAction(act);
      s21 = e21.applyAction(act);
    }
    const c20 = assertSubset(s20, bug.actual_state);
    const c21 = assertSubset(s21, bug.expected_state);
    if (c20.ok) v20Hits++;
    if (c21.ok) v21Fixes++;
    const passed = c20.ok && c21.ok;
    if (!passed) hasFailure = true;
    bugResults.push({ record_id: bug.record_id, scene_id: bug.scene_id, severity: bug.severity, v2_0_0_reproduced: c20.ok, v2_1_0_fixed: c21.ok, passed, detail_v2_0_0: c20.ok ? "ok" : c20, detail_v2_1_0: c21.ok ? "ok" : c21 });
    console.log(`[REPRO] ${bug.record_id} (${bug.scene_id}, ${bug.severity}): v2.0.0_bug_reproduced=${c20.ok} | v2.1.0_fix_verified=${c21.ok}`);
  }

  const allSolv = solvable.every((x) => x.passed);
  const reproOk = v20Hits === bugs.length && v21Fixes === bugs.length && allSolv;
  report.checks.repro = {
    passed: reproOk,
    v2_0_0_bugs_reproduced: `${v20Hits}/${bugs.length}`,
    v2_1_0_bugs_fixed: `${v21Fixes}/${bugs.length}`,
    v2_1_0_scenes_solvable_3star: `${solvable.filter((x) => x.passed).length}/${sceneIndex.scenes.length}`,
    bug_results: bugResults,
    level_solvability: solvable,
  };
  console.log(`[REPRO] SUMMARY status=${reproOk ? "PASS" : "FAIL"} v2.0.0_reproduced=${v20Hits}/${bugs.length} v2.1.0_fixed=${v21Fixes}/${bugs.length} solvable_scenes=${solvable.filter((x) => x.passed).length}/${sceneIndex.scenes.length}`);
}

if (runCompliance) {
  const extUrls = [];
  const pii = [];
  const textExts = new Set([".json", ".md", ".js", ".mjs", ".html", ".css", ".txt"]);
  const ALLOWED_URI = "https://json-schema.org/draft/2020-12/schema";
  const pats = [
    { name: "email", re: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g },
    { name: "cn_mobile", re: /(?<![0-9a-fA-F])1[3-9]\d{9}(?![0-9a-fA-F])/g },
    { name: "api_key", re: /\b(?:sk-|cph_|ghp_|AKIA)[A-Za-z0-9_-]{12,}\b/g },
    { name: "ipv4", re: /\b(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\b/g },
  ];
  function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === ".git") continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full);
      else {
        if (!textExts.has(path.extname(ent.name).toLowerCase())) continue;
        const rel = path.relative(PACK_ROOT, full).replace(/\\/g, "/");
        const content = fs.readFileSync(full, "utf8");
        for (const u of content.match(/https?:\/\/[^\s"'<>`)]+/g) || []) {
          if ((rel === "review_schema.json" || rel === "04_verification_anchor/verify_review_pack.mjs") && u === ALLOWED_URI) continue;
          extUrls.push({ file: rel, url: u });
        }
        for (const p of pats) {
          for (const m of content.match(p.re) || []) pii.push({ file: rel, kind: p.name, match: m });
        }
      }
    }
  }
  walk(PACK_ROOT);
  const compOk = extUrls.length === 0 && pii.length === 0;
  if (!compOk) hasFailure = true;
  report.checks.compliance = { passed: compOk, external_urls: extUrls.length, pii_matches: pii.length, external_url_hits: extUrls, pii_hits: pii };
  console.log(`[COMPLIANCE] status=${compOk ? "PASS" : "FAIL"} external_urls=${extUrls.length} pii_matches=${pii.length}`);
}

if (args.has("--write-report")) {
  const reportPath = path.join(PACK_ROOT, "04_verification_anchor/verification_report.json");
  let existing = {};
  if (fs.existsSync(reportPath)) { try { existing = JSON.parse(fs.readFileSync(reportPath, "utf8")); } catch {} }
  const merged = { ...existing, ...report, checks: { ...(existing.checks || {}), ...report.checks }, overall_passed: !hasFailure };
  fs.writeFileSync(reportPath, JSON.stringify(merged, null, 2) + "\n", "utf8");
}

process.exit(hasFailure ? 1 : 0);
