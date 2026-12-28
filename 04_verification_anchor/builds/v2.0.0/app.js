import { StarlineBastionEngine, BUILD_VERSION } from "./engine.js";

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const sceneSelect = document.getElementById("scene-select");
const sceneDesc = document.getElementById("scene-desc");
const banner = document.getElementById("banner");

let engine = null;
let scenesData = [];

function render() {
  if (!engine) return;
  const st = engine.getState();
  const tpl = scenesData.find((s) => s.scene_id === st.sceneId);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Tactical grid
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 1;
  for (let x = 0; x <= canvas.width; x += 76) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
  for (let y = 0; y <= canvas.height; y += 62) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }

  // Enemy starline lane
  ctx.strokeStyle = "#3b82f6";
  ctx.lineWidth = 28;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(50, 260);
  ctx.lineTo(710, 260);
  ctx.stroke();
  ctx.strokeStyle = "#93c5fd";
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(50, 260);
  ctx.lineTo(710, 260);
  ctx.stroke();
  ctx.setLineDash([]);

  // Build slots
  for (const sl of tpl.build_slots) {
    const px = sl.x * 115;
    const py = sl.y * 85;
    ctx.fillStyle = "#172554";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.fillRect(px - 34, py - 34, 68, 68);
    ctx.strokeRect(px - 34, py - 34, 68, 68);
    ctx.fillStyle = "#bae6fd";
    ctx.font = "bold 12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(sl.id, px, py + 4);
  }

  // Placed towers
  for (const tw of st.towers) {
    const slot = [...tpl.build_slots, ...tpl.blocked_slots].find((s) => s.id === tw.slotId);
    if (!slot) continue;
    const px = slot.x * 115;
    const py = slot.y * 85;
    ctx.beginPath();
    ctx.arc(px, py, 24, 0, Math.PI * 2);
    ctx.fillStyle = tw.level >= 2 ? "#f59e0b" : "#ef4444";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`L${tw.level}:${tw.dps}`, px, py + 4);
  }

  // Boss / Wave HUD box on canvas
  ctx.fillStyle = "rgba(15,23,42,0.88)";
  ctx.fillRect(20, 20, 320, 92);
  ctx.strokeStyle = "#ef4444";
  ctx.strokeRect(20, 20, 320, 92);
  ctx.fillStyle = "#fecaca";
  ctx.font = "bold 13px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`Starline Bastion ${BUILD_VERSION} | ${st.sceneId} (${st.levelSeed})`, 32, 44);
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "12px sans-serif";
  ctx.fillText(`Wave Enemies: ${st.spawnedEnemies}/${tpl.wave_enemies} | Boss HP: ${st.bossHp} (Armor ${tpl.enemy_armor})`, 32, 68);
  ctx.fillText(`Skill CD: ${st.skillCooldown}s | Range x${st.rangeMultiplier} | DoubleCharge: ${st.doubleChargeCount}`, 32, 92);

  document.getElementById("hud-scene").textContent = st.sceneId;
  document.getElementById("hud-gold").textContent = String(st.gold);
  document.getElementById("hud-gems").textContent = String(st.gems);
  document.getElementById("hud-pity").textContent = `${st.pityCounter}/50`;
  document.getElementById("hud-lives").textContent = `${st.lives}/${st.maxLives}`;
  document.getElementById("hud-stars").textContent = "★".repeat(st.stars) + "☆".repeat(3 - st.stars);
  document.getElementById("hud-status").textContent = st.status;
  sceneDesc.textContent = `${tpl.title} · 难度：${tpl.difficulty_tier} · 种子：${tpl.level_seed}`;

  if (st.negativeDamageHeal) {
    banner.textContent = `警告(BUG-10)：攻击低于护甲导致负伤害回血！Boss HP=${st.bossHp}`;
  } else if (st.doubleChargeCount > 0) {
    banner.textContent = `警告(BUG-01)：双击扣费异常！doubleChargeCount=${st.doubleChargeCount}, Gold=${st.gold}`;
  } else if (st.missedSpawns > 0) {
    banner.textContent = `警告(BUG-02)：3x 切速漏刷敌人！missedSpawns=${st.missedSpawns}`;
  } else {
    banner.textContent = `v2.0.0 基线运行中 | 炮塔=${st.towerCount} | 利息=${st.interestGranted}`;
  }
}

async function boot() {
  const idx = await (await fetch("../../scene_index.json")).json();
  scenesData = idx.scenes;
  engine = new StarlineBastionEngine(scenesData);
  sceneSelect.innerHTML = "";
  for (const s of scenesData) {
    const opt = document.createElement("option");
    opt.value = s.scene_id;
    opt.textContent = `${s.scene_id} · ${s.title}`;
    sceneSelect.appendChild(opt);
  }
  sceneSelect.addEventListener("change", () => { engine.applyAction({ type: "select_scene", sceneId: sceneSelect.value }); render(); });
  document.getElementById("btn-buy-s1").addEventListener("click", () => { engine.applyAction({ type: "buy_tower", slotId: "S1", towerType: "laser", dt_ms: 30 }); render(); });
  document.getElementById("btn-upgrade-s1").addEventListener("click", () => { engine.applyAction({ type: "upgrade_tower", slotId: "S1" }); render(); });
  document.getElementById("btn-sell-s1").addEventListener("click", () => { engine.applyAction({ type: "sell_tower", slotId: "S1" }); render(); });
  document.getElementById("btn-wave-1x").addEventListener("click", () => { engine.applyAction({ type: "run_wave", speed: 1 }); render(); });
  document.getElementById("btn-wave-3x").addEventListener("click", () => { engine.applyAction({ type: "run_wave", speed: 3, speedSwitchOnBoundary: true }); render(); });
  document.getElementById("btn-pause").addEventListener("click", () => { engine.applyAction({ type: "pause_and_wait", seconds: 5 }); render(); });
  document.getElementById("btn-gacha").addEventListener("click", () => { engine.applyAction({ type: "gacha_10_pull" }); render(); });
  document.getElementById("btn-pass").addEventListener("click", () => { engine.applyAction({ type: "claim_pass_tier", tier: 1, rewardGems: 200, inAnim: true }); render(); });
  document.getElementById("btn-hit-boss").addEventListener("click", () => { engine.applyAction({ type: "hit_boss", attack: 25 }); render(); });

  window.__STARLINE__ = {
    version: BUILD_VERSION,
    getState: () => engine.getState(),
    applyAction: (act) => {
      const r = engine.applyAction(act);
      sceneSelect.value = r.sceneId;
      render();
      return r;
    },
  };
  render();
}
boot();
