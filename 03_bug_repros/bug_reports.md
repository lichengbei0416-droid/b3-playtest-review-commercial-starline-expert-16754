# 03 确定性商业化边界 Bug 复现报告集（15 条）

| 编号 | 严重度 | 发现版本 | 场景 | 种子 | 时间戳(ms) | 缺陷类别 | Bug 标题 | 修复版本 |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- | :--- | :--- |
| `BUG-01` | `P0` | `v2.0.0` | `scene_01` | `SB-01-5101` | 8400 | `double_charge_economy` | 50ms 内双击建塔按钮触发双倍扣费导致金币跌为负数 | `v2.1.0` |
| `BUG-02` | `P0` | `v2.0.0` | `scene_02` | `SB-02-5208` | 22600 | `speed_spawn_skip` | 刷怪边界帧切换 3x 倍速导致波次漏刷 50% 敌兵 | `v2.1.0` |
| `BUG-03` | `P1` | `v2.0.0` | `scene_03` | `SB-03-5314` | 31800 | `pause_cooldown_leak` | 战术暂停期间技能冷却计时器未冻结继续倒数归零 | `v2.1.0` |
| `BUG-04` | `P1` | `v2.0.0` | `scene_04` | `SB-04-5422` | 40500 | `refund_economy_exploit` | 出售 2 级炮塔全额退款 100% 违背 70% 折旧经济规则 | `v2.1.0` |
| `BUG-05` | `P0` | `v2.0.0` | `scene_05` | `SB-05-5539` | 52900 | `gacha_pity_reset_bug` | 军备十连抽卡出 SR 误重置 50 抽 SSR 保底计数器 | `v2.1.0` |
| `BUG-06` | `P1` | `v2.0.0` | `scene_06` | `SB-06-5641` | 37400 | `mobile_hud_overlap` | 视口缩至 390x844 移动端竖屏导致底部商店与开波按钮重叠 | `v2.1.0` |
| `BUG-07` | `P0` | `v2.0.0` | `scene_07` | `SB-07-5758` | 4800 | `corrupted_storage_crash` | localStorage 损坏 JSON 存档引发未降级 SyntaxError 启动崩溃 | `v2.1.0` |
| `BUG-08` | `P1` | `v2.0.0` | `scene_08` | `SB-08-5862` | 48200 | `upgrade_cooldown_zero_dps` | 炮塔攻击冷却间隙执行升级导致有效 DPS 异常归零 | `v2.1.0` |
| `BUG-09` | `P0` | `v2.0.0` | `scene_09` | `SB-09-5973` | 59300 | `duplicate_reward_claim` | 赛季通行证领奖动画帧内双击重复发放双倍星晶奖励 | `v2.1.0` |
| `BUG-10` | `P1` | `v2.0.0` | `scene_10` | `SB-10-6084` | 62100 | `negative_damage_heal` | 重甲首领护甲高于炮塔攻击力时产生负伤害反而为首领回血 | `v2.1.0` |
| `BUG-11` | `P2` | `v2.0.0` | `scene_10` | `SB-10-6084` | 71500 | `interest_cap_overflow` | 高金币持仓通关利息未执行 50G 封顶上限导致经济溢出 | `v2.1.0` |
| `BUG-12` | `P1` | `v2.0.0` | `scene_11` | `SB-11-6190` | 83400 | `cross_scene_debuff_leak` | 第 11 关暗夜射程减益 0.8 切回第 3 关后发生跨关状态泄露 | `v2.1.0` |
| `BUG-13` | `P0` | `v2.0.0` | `scene_11` | `SB-11-6190` | 77100 | `invalid_path_placement` | 快速拖拽建塔绕过行进路径校验将炮塔非法落在 P1 路径格上 | `v2.1.0` |
| `BUG-14` | `P2` | `v2.0.0` | `scene_12` | `SB-12-6299` | 90200 | `star_rating_off_by_one` | 终关无伤满血（10/10）通关因严格大于比较仅判 2 星 | `v2.1.0` |
| `BUG-15` | `P0` | `v2.0.0` | `scene_12` | `SB-12-6299` | 94100 | `settlement_race_corruption` | 终关胜利结算帧内并发点击重玩导致战役进度状态损坏 | `v2.1.0` |

### BUG-01 [P0] 50ms 内双击建塔按钮触发双倍扣费导致金币跌为负数
- 锚点：`v2.0.0` / `scene_01` / `SB-01-5101` / `8400ms` / `first_day_novice`
- 代码定位：`builds/v2.0.0/engine.js:case 'buy_tower' (deducts gold again when dt_ms < 60 on occupied slot)`
- 复现步骤：
  1. 进入 v2.0.0 场景 scene_01（初始金币 120G）。
  2. 对 S1 槽位购买 laser 炮塔（80G），紧接着在 dt_ms=30 内再次点击购买 S1。
  3. 观察结果：仅建成 1 座炮塔，但金币被双扣至 -40G，doubleChargeCount=1。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_01"}, {"type": "buy_tower", "slotId": "S1", "towerType": "laser", "dt_ms": 200}, {"type": "buy_tower", "slotId": "S1", "towerType": "laser", "dt_ms": 30}]`
- 预期状态(`v2.1.0`)：`{"gold": 40, "towerCount": 1, "doubleChargeCount": 0}`
- 实际缺陷(`v2.0.0`)：`{"gold": -40, "towerCount": 1, "doubleChargeCount": 1}`

### BUG-02 [P0] 刷怪边界帧切换 3x 倍速导致波次漏刷 50% 敌兵
- 锚点：`v2.0.0` / `scene_02` / `SB-02-5208` / `22600ms` / `f2p_longterm`
- 代码定位：`builds/v2.0.0/engine.js:case 'run_wave' (speedSwitchOnBoundary at 3x drops half of wave_enemies)`
- 复现步骤：
  1. 进入 scene_02（配置 wave_enemies=4），在 S1 建造一座激光塔。
  2. 在刷怪边界帧触发 3x 倍速开波（speed=3, speedSwitchOnBoundary=true）。
  3. 检查刷怪计数：仅生成 2 个敌兵，missedSpawns=2。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_02"}, {"type": "buy_tower", "slotId": "S1", "towerType": "laser", "dt_ms": 200}, {"type": "run_wave", "speed": 3, "speedSwitchOnBoundary": true}]`
- 预期状态(`v2.1.0`)：`{"spawnedEnemies": 4, "missedSpawns": 0}`
- 实际缺陷(`v2.0.0`)：`{"spawnedEnemies": 2, "missedSpawns": 2}`

### BUG-03 [P1] 战术暂停期间技能冷却计时器未冻结继续倒数归零
- 锚点：`v2.0.0` / `scene_03` / `SB-03-5314` / `31800ms` / `hardcore_strategy`
- 代码定位：`builds/v2.0.0/engine.js:case 'pause_and_wait' (decrements skillCooldown while paused)`
- 复现步骤：
  1. 进入 scene_03（初始技能冷却 skillCooldown=5s）。
  2. 点击暂停并等待 5 秒（pause_and_wait, seconds=5）。
  3. 观察冷却时间：v2.0.0 在暂停态将 skillCooldown 扣减至 0，cooldownLeaked=true。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_03"}, {"type": "pause_and_wait", "seconds": 5}]`
- 预期状态(`v2.1.0`)：`{"paused": true, "skillCooldown": 5, "cooldownLeaked": false}`
- 实际缺陷(`v2.0.0`)：`{"paused": true, "skillCooldown": 0, "cooldownLeaked": true}`

### BUG-04 [P1] 出售 2 级炮塔全额退款 100% 违背 70% 折旧经济规则
- 锚点：`v2.0.0` / `scene_04` / `SB-04-5422` / `40500ms` / `hardcore_strategy`
- 代码定位：`builds/v2.0.0/engine.js:case 'sell_tower' (refunds 100% totalSpent instead of 70%)`
- 复现步骤：
  1. 进入 scene_04（初始金币 250G），建造 S1 激光塔（80G）并升级至 2 级（120G），总投入 200G，余额 50G。
  2. 出售 S1 炮塔（sell_tower）。
  3. 观察返还金币：v2.0.0 退还 200G（余额回到 250G），而非按 70% 退还 140G（余额 190G）。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_04"}, {"type": "buy_tower", "slotId": "S1", "towerType": "laser", "dt_ms": 200}, {"type": "upgrade_tower", "slotId": "S1"}, {"type": "sell_tower", "slotId": "S1"}]`
- 预期状态(`v2.1.0`)：`{"lastRefund": 140, "gold": 190, "towerCount": 0}`
- 实际缺陷(`v2.0.0`)：`{"lastRefund": 200, "gold": 250, "towerCount": 0}`

### BUG-05 [P0] 军备十连抽卡出 SR 误重置 50 抽 SSR 保底计数器
- 锚点：`v2.0.0` / `scene_05` / `SB-05-5539` / `52900ms` / `mid_high_spender_sim`
- 代码定位：`builds/v2.0.0/engine.js:case 'gacha_10_pull' (resets pityCounter on hasSr || hasSsr)`
- 复现步骤：
  1. 进入 scene_05（初始 1600 星晶，pityCounter=0）。
  2. 执行一次十连补给（gacha_10_pull，确定性结果含 1 SR + 9 R，无 SSR）。
  3. 检查保底进度：v2.0.0 因 SR 出货错误将 pityCounter 重置为 0，而非递增为 10。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_05"}, {"type": "gacha_10_pull"}]`
- 预期状态(`v2.1.0`)：`{"gems": 0, "pityCounter": 10}`
- 实际缺陷(`v2.0.0`)：`{"gems": 0, "pityCounter": 0}`

### BUG-06 [P1] 视口缩至 390x844 移动端竖屏导致底部商店与开波按钮重叠
- 锚点：`v2.0.0` / `scene_06` / `SB-06-5641` / `37400ms` / `mobile_touch`
- 代码定位：`builds/v2.0.0/engine.js:case 'resize' (marks hudOverlap=true on width < 480 due to non-responsive dock)`
- 复现步骤：
  1. 进入 scene_06（默认桌面视口 1280x720, dpr=1）。
  2. 将视口缩放至移动端竖屏 390x844 (dpr=2)。
  3. 检查布局碰撞标志：v2.0.0 触发 hudOverlap=true。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_06"}, {"type": "resize", "width": 390, "height": 844, "dpr": 2}]`
- 预期状态(`v2.1.0`)：`{"hudOverlap": false}`
- 实际缺陷(`v2.0.0`)：`{"hudOverlap": true}`

### BUG-07 [P0] localStorage 损坏 JSON 存档引发未降级 SyntaxError 启动崩溃
- 锚点：`v2.0.0` / `scene_07` / `SB-07-5758` / `4800ms` / `f2p_longterm`
- 代码定位：`builds/v2.0.0/engine.js:case 'load_storage' (crashes without default profile fallback)`
- 复现步骤：
  1. 进入 scene_07 并向 load_storage 传入截断损坏 JSON '{broken_profile: 1'。
  2. 观察引擎启动状态：v2.0.0 进入 bootStatus='crashed' 且 lastError='SyntaxError'。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_07"}, {"type": "load_storage", "rawJson": "{broken_profile: 1"}]`
- 预期状态(`v2.1.0`)：`{"bootStatus": "recovered_default", "lastError": null}`
- 实际缺陷(`v2.0.0`)：`{"bootStatus": "crashed", "lastError": "SyntaxError"}`

### BUG-08 [P1] 炮塔攻击冷却间隙执行升级导致有效 DPS 异常归零
- 锚点：`v2.0.0` / `scene_08` / `SB-08-5862` / `48200ms` / `mobile_touch`
- 代码定位：`builds/v2.0.0/engine.js:case 'upgrade_tower' (sets dps=0 when midCooldown is true)`
- 复现步骤：
  1. 进入 scene_08（初始 280G），在 S1 建造处于攻击冷却中的激光塔（midCooldown=true）。
  2. 立即点击升级 S1 至 2 级（upgrade_tower）。
  3. 检查炮塔输出：v2.0.0 将 effectiveDps 错置为 0 而非 45。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_08"}, {"type": "buy_tower", "slotId": "S1", "towerType": "laser", "dt_ms": 200, "midCooldown": true}, {"type": "upgrade_tower", "slotId": "S1", "midCooldown": true}]`
- 预期状态(`v2.1.0`)：`{"effectiveDps": 45}`
- 实际缺陷(`v2.0.0`)：`{"effectiveDps": 0}`

### BUG-09 [P0] 赛季通行证领奖动画帧内双击重复发放双倍星晶奖励
- 锚点：`v2.0.0` / `scene_09` / `SB-09-5973` / `59300ms` / `mid_high_spender_sim`
- 代码定位：`builds/v2.0.0/engine.js:case 'claim_pass_tier' (bypasses passClaimedTiers when inAnim=true)`
- 复现步骤：
  1. 进入 scene_09（初始 0 星晶）。
  2. 领取通行证 Tier 1（+200 星晶），在奖励动画帧内（inAnim=true）再次点击领取 Tier 1。
  3. 检查星晶余额：v2.0.0 发放 400 星晶，duplicateClaimCount=1。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_09"}, {"type": "claim_pass_tier", "tier": 1, "rewardGems": 200, "inAnim": false}, {"type": "claim_pass_tier", "tier": 1, "rewardGems": 200, "inAnim": true}]`
- 预期状态(`v2.1.0`)：`{"gems": 200, "duplicateClaimCount": 0}`
- 实际缺陷(`v2.0.0`)：`{"gems": 400, "duplicateClaimCount": 1}`

### BUG-10 [P1] 重甲首领护甲高于炮塔攻击力时产生负伤害反而为首领回血
- 锚点：`v2.0.0` / `scene_10` / `SB-10-6084` / `62100ms` / `hardcore_strategy`
- 代码定位：`builds/v2.0.0/engine.js:case 'hit_boss' (omits Math.max(1, attack - armor))`
- 复现步骤：
  1. 进入 scene_10（重甲首领 HP=1000，Armor=40）。
  2. 以 25 攻击力击中首领（hit_boss, attack=25）。
  3. 观察首领血量：v2.0.0 计算 25-40=-15 导致 bossHp 飙升至 1015，negativeDamageHeal=true。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_10"}, {"type": "hit_boss", "attack": 25}]`
- 预期状态(`v2.1.0`)：`{"bossHp": 999, "negativeDamageHeal": false}`
- 实际缺陷(`v2.0.0`)：`{"bossHp": 1015, "negativeDamageHeal": true}`

### BUG-11 [P2] 高金币持仓通关利息未执行 50G 封顶上限导致经济溢出
- 锚点：`v2.0.0` / `scene_10` / `SB-10-6084` / `71500ms` / `f2p_longterm`
- 代码定位：`builds/v2.0.0/engine.js:case 'run_wave' (interestGranted omits Math.min(50, ...))`
- 复现步骤：
  1. 进入 scene_10（初始金币 1200G），建造 S1 激光塔（花费 80G，剩余 1120G）。
  2. 开启波次通关（run_wave, speed=1）。
  3. 检查利息发放额：v2.0.0 发放 112G，超出 50G 文档封顶上限。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_10"}, {"type": "buy_tower", "slotId": "S1", "towerType": "laser", "dt_ms": 200}, {"type": "run_wave", "speed": 1}]`
- 预期状态(`v2.1.0`)：`{"interestGranted": 50, "gold": 1170}`
- 实际缺陷(`v2.0.0`)：`{"interestGranted": 112, "gold": 1232}`

### BUG-12 [P1] 第 11 关暗夜射程减益 0.8 切回第 3 关后发生跨关状态泄露
- 锚点：`v2.0.0` / `scene_11` / `SB-11-6190` / `83400ms` / `hardcore_strategy`
- 代码定位：`builds/v2.0.0/engine.js:selectScene() (never resets rangeMultiplier back to 1.0)`
- 复现步骤：
  1. 进入 scene_11（range_multiplier=0.8 暗夜减益生效）。
  2. 直接切回常规关卡 scene_03（期望 range_multiplier=1.0）。
  3. 检查射程倍率：v2.0.0 仍残留 rangeMultiplier=0.8。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_11"}, {"type": "select_scene", "sceneId": "scene_03"}]`
- 预期状态(`v2.1.0`)：`{"sceneId": "scene_03", "rangeMultiplier": 1.0}`
- 实际缺陷(`v2.0.0`)：`{"sceneId": "scene_03", "rangeMultiplier": 0.8}`

### BUG-13 [P0] 快速拖拽建塔绕过行进路径校验将炮塔非法落在 P1 路径格上
- 锚点：`v2.0.0` / `scene_11` / `SB-11-6190` / `77100ms` / `mobile_touch`
- 代码定位：`builds/v2.0.0/engine.js:case 'buy_tower' (rapidDrag skips blocked_slots rejection)`
- 复现步骤：
  1. 进入 scene_11，确认 P1 属于 blocked_slots（敌兵行进路径）。
  2. 以快速拖拽标记（rapidDrag=true）向 P1 投放 laser 炮塔。
  3. 观察结果：v2.0.0 允许非法建造并置 pathBlockedInvalid=true，towerCount=1。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_11"}, {"type": "buy_tower", "slotId": "P1", "towerType": "laser", "rapidDrag": true}]`
- 预期状态(`v2.1.0`)：`{"pathBlockedInvalid": false, "towerCount": 0}`
- 实际缺陷(`v2.0.0`)：`{"pathBlockedInvalid": true, "towerCount": 1}`

### BUG-14 [P2] 终关无伤满血（10/10）通关因严格大于比较仅判 2 星
- 锚点：`v2.0.0` / `scene_12` / `SB-12-6299` / `90200ms` / `first_day_novice`
- 代码定位：`builds/v2.0.0/engine.js:case 'run_wave' (uses lives > maxLives instead of >=)`
- 复现步骤：
  1. 进入 scene_12（maxLives=10），建造 S1 脉冲塔并开启波次无伤通关。
  2. 检查星级评定：lives=10 等于 maxLives=10，但 v2.0.0 仅授予 2 星。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_12"}, {"type": "buy_tower", "slotId": "S1", "towerType": "pulse", "dt_ms": 200}, {"type": "run_wave", "speed": 1}]`
- 预期状态(`v2.1.0`)：`{"status": "won", "lives": 10, "stars": 3}`
- 实际缺陷(`v2.0.0`)：`{"status": "won", "lives": 10, "stars": 2}`

### BUG-15 [P0] 终关胜利结算帧内并发点击重玩导致战役进度状态损坏
- 锚点：`v2.0.0` / `scene_12` / `SB-12-6299` / `94100ms` / `first_day_novice`
- 代码定位：`builds/v2.0.0/engine.js:case 'settlement_retry_click' (corrupts status during inSettlementFrame)`
- 复现步骤：
  1. 进入 scene_12，建造炮塔并触发 run_wave 进入胜利结算帧（inSettlementFrame=true）。
  2. 在结算完成前并发点击 Retry（settlement_retry_click）。
  3. 检查状态：v2.0.0 变为 status='desynced' 且 victoryStateCorrupted=true。
- 操作序列：`[{"type": "select_scene", "sceneId": "scene_12"}, {"type": "buy_tower", "slotId": "S1", "towerType": "pulse", "dt_ms": 200}, {"type": "run_wave", "speed": 1}, {"type": "settlement_retry_click"}]`
- 预期状态(`v2.1.0`)：`{"status": "won", "victoryStateCorrupted": false}`
- 实际缺陷(`v2.0.0`)：`{"status": "desynced", "victoryStateCorrupted": true}`
