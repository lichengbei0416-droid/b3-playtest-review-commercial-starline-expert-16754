// Starline Bastion 星链防线 - v2.0.0 Live Baseline Engine (Pure ES2022, Zero External Dependencies)
// Intentionally preserves all 15 documented baseline defects (BUG-01..BUG-15) for deterministic QA regression against v2.1.0.

export const BUILD_VERSION = "v2.0.0";

export const TOWER_SPECS = {
  laser: { cost: 80, upgradeCost: 120, baseDps: 25, upgradedDps: 45 },
  pulse: { cost: 100, upgradeCost: 120, baseDps: 35, upgradedDps: 65 },
};

function deepClone(x) {
  return JSON.parse(JSON.stringify(x));
}

export class StarlineBastionEngine {
  constructor(scenes) {
    this.buildVersion = BUILD_VERSION;
    this.scenesById = new Map(scenes.map((s) => [s.scene_id, s]));
    this.rangeMultiplier = 1.0;
    this.pityCounter = 0;
    this.bootStatus = "ok";
    this.lastError = null;
    this.viewport = { width: 1280, height: 720, dpr: 1, hudOverlap: false };
    this.selectScene(scenes[0].scene_id);
  }

  selectScene(sceneId) {
    const tpl = this.scenesById.get(sceneId);
    if (!tpl) throw new Error(`Unknown scene_id: ${sceneId}`);
    this.tpl = tpl;
    this.sceneId = tpl.scene_id;
    this.levelSeed = tpl.level_seed;
    this.gold = tpl.starting_gold;
    this.gems = tpl.starting_gems;
    this.lives = tpl.max_lives;
    this.maxLives = tpl.max_lives;
    this.towers = [];
    this.status = "playing";
    this.paused = false;
    this.speed = 1;
    this.stars = 0;
    this.skillCooldown = 5;
    this.cooldownLeaked = false;
    this.doubleChargeCount = 0;
    this.spawnedEnemies = 0;
    this.missedSpawns = 0;
    this.lastRefund = 0;
    this.pityCounter = 0;
    this.passClaimedTiers = new Set();
    this.duplicateClaimCount = 0;
    this.bossHp = tpl.enemy_hp;
    this.negativeDamageHeal = false;
    this.interestGranted = 0;
    this.pathBlockedInvalid = false;
    this.inSettlementFrame = false;
    this.victoryStateCorrupted = false;
    // BUG-12 (v2.0.0): applies scene_11 debuff (0.8) but fails to reset rangeMultiplier when switching back to normal scenes!
    if (tpl.range_multiplier < 1.0) {
      this.rangeMultiplier = tpl.range_multiplier;
    }
    return this.getState();
  }

  _getTower(slotId) {
    return this.towers.find((t) => t.slotId === slotId);
  }

  applyAction(act) {
    if (!act || typeof act !== "object") return this.getState();

    switch (act.type) {
      case "select_scene":
        return this.selectScene(act.sceneId);

      case "buy_tower": {
        const spec = TOWER_SPECS[act.towerType || "laser"];
        if (!spec) return this.getState();
        const isBlocked = this.tpl.blocked_slots.some((b) => b.id === act.slotId);
        // BUG-13 (v2.0.0): rapid drag-drop (rapidDrag=true) bypasses path collision check!
        if (isBlocked && !act.rapidDrag) return this.getState();
        if (isBlocked && act.rapidDrag) {
          this.pathBlockedInvalid = true;
          this.gold -= spec.cost;
          this.towers.push({ slotId: act.slotId, type: act.towerType || "laser", level: 1, dps: spec.baseDps, totalSpent: spec.cost, midCooldown: false });
          return this.getState();
        }
        const existing = this._getTower(act.slotId);
        // BUG-01 (v2.0.0): rapid double-click (dt_ms < 60) deducts gold a second time even when slot is occupied!
        if (existing) {
          if ((act.dt_ms ?? 200) < 60) {
            this.gold -= spec.cost;
            this.doubleChargeCount += 1;
          }
          return this.getState();
        }
        if (this.gold < spec.cost) return this.getState();
        this.gold -= spec.cost;
        this.towers.push({ slotId: act.slotId, type: act.towerType || "laser", level: 1, dps: spec.baseDps, totalSpent: spec.cost, midCooldown: Boolean(act.midCooldown) });
        return this.getState();
      }

      case "upgrade_tower": {
        const t = this._getTower(act.slotId);
        if (!t || t.level >= 2) return this.getState();
        const spec = TOWER_SPECS[t.type];
        if (this.gold < spec.upgradeCost) return this.getState();
        this.gold -= spec.upgradeCost;
        t.level = 2;
        t.totalSpent += spec.upgradeCost;
        // BUG-08 (v2.0.0): upgrading while midCooldown=true zeroes effectiveDps instead of applying upgradedDps!
        t.dps = (act.midCooldown || t.midCooldown) ? 0 : spec.upgradedDps;
        return this.getState();
      }

      case "sell_tower": {
        const idx = this.towers.findIndex((t) => t.slotId === act.slotId);
        if (idx === -1) return this.getState();
        const t = this.towers[idx];
        // BUG-04 (v2.0.0): refunds 100% of totalSpent instead of 70% depreciation!
        this.lastRefund = t.totalSpent;
        this.gold += this.lastRefund;
        this.towers.splice(idx, 1);
        return this.getState();
      }

      case "run_wave": {
        this.speed = act.speed || 1;
        // BUG-02 (v2.0.0): switching to 3x speed on spawn boundary skips half the wave enemies!
        if (act.speedSwitchOnBoundary && this.speed >= 3) {
          this.spawnedEnemies = Math.floor(this.tpl.wave_enemies / 2);
          this.missedSpawns = this.tpl.wave_enemies - this.spawnedEnemies;
        } else {
          this.spawnedEnemies = this.tpl.wave_enemies;
          this.missedSpawns = 0;
        }
        const totalDps = this.towers.reduce((sum, t) => sum + t.dps, 0);
        if (totalDps > 0) {
          this.status = "won";
          this.inSettlementFrame = true;
          // BUG-11 (v2.0.0): interest calculation omits the documented 50-gold cap!
          this.interestGranted = Math.round(this.gold * 0.1);
          this.gold += this.interestGranted;
          // BUG-14 (v2.0.0): strict > instead of >= denies 3 stars when lives === maxLives!
          this.stars = this.lives > this.maxLives ? 3 : this.lives >= this.maxLives - 2 ? 2 : 1;
        }
        return this.getState();
      }

      case "pause_and_wait": {
        this.paused = true;
        const secs = act.seconds || 5;
        // BUG-03 (v2.0.0): skillCooldown keeps counting down while game is paused!
        this.skillCooldown = Math.max(0, this.skillCooldown - secs);
        if (secs > 0) this.cooldownLeaked = true;
        return this.getState();
      }

      case "gacha_10_pull": {
        if (this.gems < 1600) return this.getState();
        this.gems -= 1600;
        // Deterministic 10-pull containing 1 SR + 9 R (no SSR)
        const hasSr = true;
        const hasSsr = false;
        this.pityCounter += 10;
        // BUG-05 (v2.0.0): erroneously resets SSR pityCounter to 0 on SR drop!
        if (hasSr || hasSsr) {
          this.pityCounter = 0;
        }
        return this.getState();
      }

      case "resize": {
        this.viewport.width = act.width;
        this.viewport.height = act.height;
        this.viewport.dpr = act.dpr || 1;
        // BUG-06 (v2.0.0): fixed 140px bottom bar overlaps wave button when width < 480!
        this.viewport.hudOverlap = act.width < 480;
        return this.getState();
      }

      case "load_storage": {
        // BUG-07 (v2.0.0): fails to recover default profile on malformed JSON!
        try {
          JSON.parse(act.rawJson);
          this.bootStatus = "ok";
          this.lastError = null;
        } catch (err) {
          this.bootStatus = "crashed";
          this.lastError = err.name;
        }
        return this.getState();
      }

      case "claim_pass_tier": {
        const tier = act.tier || 1;
        const reward = act.rewardGems || 200;
        // BUG-09 (v2.0.0): double-click during animation (inAnim=true) bypasses passClaimedTiers check!
        if (this.passClaimedTiers.has(tier) && !act.inAnim) return this.getState();
        if (this.passClaimedTiers.has(tier) && act.inAnim) {
          this.duplicateClaimCount += 1;
        }
        this.passClaimedTiers.add(tier);
        this.gems += reward;
        return this.getState();
      }

      case "hit_boss": {
        const rawAttack = act.attack || 25;
        // BUG-10 (v2.0.0): omits Math.max(1, ...) floor, so rawAttack < armor produces negative damage and HEALS boss!
        const dmg = rawAttack - this.tpl.enemy_armor;
        this.bossHp -= dmg;
        if (dmg < 0) this.negativeDamageHeal = true;
        return this.getState();
      }

      case "settlement_retry_click": {
        // BUG-15 (v2.0.0): clicking Retry during settlement frame leaves campaign status desynced!
        if (this.inSettlementFrame) {
          this.status = "desynced";
          this.victoryStateCorrupted = true;
        }
        return this.getState();
      }

      default:
        return this.getState();
    }
  }

  getState() {
    const firstTower = this.towers[0] || null;
    return {
      buildVersion: this.buildVersion,
      sceneId: this.sceneId,
      levelSeed: this.levelSeed,
      status: this.status,
      gold: this.gold,
      gems: this.gems,
      lives: this.lives,
      maxLives: this.maxLives,
      stars: this.stars,
      speed: this.speed,
      paused: this.paused,
      towerCount: this.towers.length,
      effectiveDps: firstTower ? firstTower.dps : 0,
      doubleChargeCount: this.doubleChargeCount,
      spawnedEnemies: this.spawnedEnemies,
      missedSpawns: this.missedSpawns,
      skillCooldown: this.skillCooldown,
      cooldownLeaked: this.cooldownLeaked,
      lastRefund: this.lastRefund,
      pityCounter: this.pityCounter,
      hudOverlap: this.viewport.hudOverlap,
      bootStatus: this.bootStatus,
      lastError: this.lastError,
      duplicateClaimCount: this.duplicateClaimCount,
      bossHp: this.bossHp,
      negativeDamageHeal: this.negativeDamageHeal,
      interestGranted: this.interestGranted,
      rangeMultiplier: this.rangeMultiplier,
      pathBlockedInvalid: this.pathBlockedInvalid,
      victoryStateCorrupted: this.victoryStateCorrupted,
      towers: deepClone(this.towers),
      viewport: { ...this.viewport },
    };
  }
}
