# 01 商业化多画像结构化试玩评价（15 份）

| 编号 | 版本 | 场景 | 种子 | 时间戳(ms) | 画像 | 严重度 | 综合分 | 核心摘要 | 修复核验 |
| :--- | :--- | :--- | :--- | ---: | :--- | :--- | ---: | :--- | :--- |
| `EVAL-01` | `v2.0.0` | `scene_01` | `SB-01-5101` | 14200 | `first_day_novice` | `P0` | 3.17 | 首关建塔反馈直观，但双击建塔 S1 直接双扣金币跌成 -40，严重打击新手信任感。 | `v2.1.0` |
| `EVAL-02` | `v2.0.0` | `scene_02` | `SB-02-5208` | 22600 | `f2p_longterm` | `P0` | 3.33 | 日常刷资源习惯切 3x 倍速，结果在刷怪边界切速直接漏刷一半敌兵，导致掉落结算偏低。 | `v2.1.0` |
| `EVAL-03` | `v2.0.0` | `scene_03` | `SB-03-5314` | 31800 | `hardcore_strategy` | `P1` | 3.50 | 战术暂停原本是微操精髓，但暂停期间技能冷却竟然继续倒数归零，沦为无限白嫖技能漏洞。 | `v2.1.0` |
| `EVAL-04` | `v2.0.0` | `scene_04` | `SB-04-5422` | 40500 | `hardcore_strategy` | `P1` | 3.17 | 出售满级炮塔竟然 100% 全额退款，使站位决策零试错成本，策略深度被严重稀释。 | `v2.1.0` |
| `EVAL-05` | `v2.0.0` | `scene_05` | `SB-05-5539` | 52900 | `mid_high_spender_sim` | `P0` | 2.83 | 商业化最致命红线：十连补给仅出 SR 就把 50 抽 SSR 保底计数清零，付费玩家会直接投诉退款。 | `v2.1.0` |
| `EVAL-06` | `v2.0.0` | `scene_06` | `SB-06-5641` | 37400 | `mobile_touch` | `P1` | 3.17 | 竖屏 390x844 下底部商店栏与开波按钮重叠，手机单手玩很容易误触开波导致还没造塔就出怪。 | `v2.1.0` |
| `EVAL-07` | `v2.0.0` | `scene_07` | `SB-07-5758` | 4800 | `f2p_longterm` | `P0` | 2.50 | 本地存档写入半截崩溃后再次进游戏直接 SyntaxError 卡死在启动页，零氪老号无法降级进入。 | `v2.1.0` |
| `EVAL-08` | `v2.0.0` | `scene_08` | `SB-08-5862` | 48200 | `mobile_touch` | `P1` | 3.00 | 激战正酣时趁炮塔刚开完火点击升级，结果升到 2 级后 DPS 居然变成 0，直接把防线打穿。 | `v2.1.0` |
| `EVAL-09` | `v2.0.0` | `scene_09` | `SB-09-5973` | 59300 | `mid_high_spender_sim` | `P0` | 3.17 | 赛季通行证领奖动画期间连点两次居然领到双份 400 星晶，属于高危线上刷钻事故。 | `v2.1.0` |
| `EVAL-10` | `v2.0.0` | `scene_10` | `SB-10-6084` | 71500 | `hardcore_strategy` | `P1` | 2.67 | 第 10 关重甲首领护甲 40 高于 1 级塔 25 攻击，打一发居然给首领回血 15 点，同时高金币利息未封顶导致滚雪球失控。 | `v2.1.0` |
| `EVAL-11` | `v2.0.0` | `scene_11` | `SB-11-6190` | 83400 | `mobile_touch` | `P0` | 2.83 | 暗夜磁暴关的 -20% 射程减益切回第 3 关后竟然还留着，且快速拖拽居然能把炮塔直接插在怪行进路径上。 | `v2.1.0` |
| `EVAL-12` | `v2.0.0` | `scene_12` | `SB-12-6299` | 94100 | `first_day_novice` | `P0` | 2.67 | 终关满血 10/10 过关竟然只判 2 星，而且结算瞬间点重玩直接把关卡状态搞成 desynced 异常。 | `v2.1.0` |
| `EVAL-13` | `v2.1.0` | `scene_05` | `SB-05-5539` | 36200 | `mid_high_spender_sim` | `P3` | 4.67 | v2.1.0 热修后抽卡与通行证体验完全达到商业上线标准：SSR 保底进度透明准确且防连点双领彻底生效。 | `v2.1.0` |
| `EVAL-14` | `v2.1.0` | `scene_10` | `SB-10-6084` | 51400 | `f2p_longterm` | `P3` | 4.67 | v2.1.0 经济与数值曲线回归稳定：护甲最低 1 点保底伤害符合直觉，利息严格 50G 封顶，零氪通关节奏舒适。 | `v2.1.0` |
| `EVAL-15` | `v2.1.0` | `scene_12` | `SB-12-6299` | 68900 | `first_day_novice` | `P3` | 4.67 | v2.1.0 终关完整回归零瑕疵：满血稳拿 3 星、结算并发重玩安全锁定，全 12 关达到可商业化买量投放水准。 | `v2.1.0` |

### EVAL-01 — `v2.0.0` / `scene_01` (`first_day_novice`, 3.17/5)
- 种子 `SB-01-5101` | 时长 58000ms | 严重度 `P0` | 6维评分：{"onboarding_clarity": 3, "core_loop_satisfaction": 4, "controls_responsiveness": 2, "economy_monetization_fairness": 3, "difficulty_pacing": 4, "retention_replayability": 3}
- 摘要：首关建塔反馈直观，但双击建塔 S1 直接双扣金币跌成 -40，严重打击新手信任感。
  - `[v2.0.0 | scene_01 | 8400ms]` 在 30ms 内连续双击 S1 建塔按钮后只造出一座激光塔，但金币从 120 扣成 -40，未做防抖和余额下限保护。
  - `[v2.0.0 | scene_01 | 14200ms]` 首关 3 个敌兵 1x 速度推进节奏舒缓，新手 1 分钟内即可读懂核心循环。
- 建议：对所有消耗型按钮增加原子槽位锁与 150ms 防抖，杜绝负数货币。（回归核验 `v2.1.0`）

### EVAL-02 — `v2.0.0` / `scene_02` (`f2p_longterm`, 3.33/5)
- 种子 `SB-02-5208` | 时长 74000ms | 严重度 `P0` | 6维评分：{"onboarding_clarity": 4, "core_loop_satisfaction": 3, "controls_responsiveness": 3, "economy_monetization_fairness": 4, "difficulty_pacing": 3, "retention_replayability": 3}
- 摘要：日常刷资源习惯切 3x 倍速，结果在刷怪边界切速直接漏刷一半敌兵，导致掉落结算偏低。
  - `[v2.0.0 | scene_02 | 22600ms]` 波次边界点击 3x 倍速后本应出 4 个敌兵实际仅刷出 2 个，missedSpawns=2，长线零氪玩家扫荡体验受损。
- 建议：使用固定步长逻辑累加器解耦倍速渲染与刷怪计时。（回归核验 `v2.1.0`）

### EVAL-03 — `v2.0.0` / `scene_03` (`hardcore_strategy`, 3.50/5)
- 种子 `SB-03-5314` | 时长 96000ms | 严重度 `P1` | 6维评分：{"onboarding_clarity": 4, "core_loop_satisfaction": 3, "controls_responsiveness": 3, "economy_monetization_fairness": 4, "difficulty_pacing": 4, "retention_replayability": 3}
- 摘要：战术暂停原本是微操精髓，但暂停期间技能冷却竟然继续倒数归零，沦为无限白嫖技能漏洞。
  - `[v2.0.0 | scene_03 | 31800ms]` 暂停 5 秒后技能冷却直接从 5s 归零（cooldownLeaked=true），彻底破坏高难关竞速榜公平性。
- 建议：暂停态下将战斗时间缩放系数设为 0，统一冻结敌兵与技能冷却计时器。（回归核验 `v2.1.0`）

### EVAL-04 — `v2.0.0` / `scene_04` (`hardcore_strategy`, 3.17/5)
- 种子 `SB-04-5422` | 时长 112000ms | 严重度 `P1` | 6维评分：{"onboarding_clarity": 4, "core_loop_satisfaction": 3, "controls_responsiveness": 4, "economy_monetization_fairness": 2, "difficulty_pacing": 3, "retention_replayability": 3}
- 摘要：出售满级炮塔竟然 100% 全额退款，使站位决策零试错成本，策略深度被严重稀释。
  - `[v2.0.0 | scene_04 | 40500ms]` 80G 建造 + 120G 升级共花 200G，出售后竟退还 200G 而非公告的 70%（140G），局内经济规划失真。
- 建议：严格按 70% 折旧率返还并在出售按钮明示“出售 (70%)”。（回归核验 `v2.1.0`）

### EVAL-05 — `v2.0.0` / `scene_05` (`mid_high_spender_sim`, 2.83/5)
- 种子 `SB-05-5539` | 时长 135000ms | 严重度 `P0` | 6维评分：{"onboarding_clarity": 3, "core_loop_satisfaction": 3, "controls_responsiveness": 4, "economy_monetization_fairness": 1, "difficulty_pacing": 4, "retention_replayability": 2}
- 摘要：商业化最致命红线：十连补给仅出 SR 就把 50 抽 SSR 保底计数清零，付费玩家会直接投诉退款。
  - `[v2.0.0 | scene_05 | 52900ms]` 消耗 1600 星晶抽十连未出 SSR（仅含保底 SR），顶部保底显示仍为 0/50 而非 10/50，存在严重商业合规风险。
- 建议：仅在出货 SSR 时重置 50 抽保底计数，并将 HUD 文案明确为“SSR保底”。（回归核验 `v2.1.0`）

### EVAL-06 — `v2.0.0` / `scene_06` (`mobile_touch`, 3.17/5)
- 种子 `SB-06-5641` | 时长 88000ms | 严重度 `P1` | 6维评分：{"onboarding_clarity": 3, "core_loop_satisfaction": 3, "controls_responsiveness": 2, "economy_monetization_fairness": 4, "difficulty_pacing": 4, "retention_replayability": 3}
- 摘要：竖屏 390x844 下底部商店栏与开波按钮重叠，手机单手玩很容易误触开波导致还没造塔就出怪。
  - `[v2.0.0 | scene_06 | 37400ms]` 切换 390x844 (dpr=2) 视口后 hudOverlap=true，底部建筑栏与开波热区发生重叠。
- 建议：在 <480px 断点将按钮网格折叠为两列紧凑流式布局，保持 >=8px 安全间距。（回归核验 `v2.1.0`）

### EVAL-07 — `v2.0.0` / `scene_07` (`f2p_longterm`, 2.50/5)
- 种子 `SB-07-5758` | 时长 42000ms | 严重度 `P0` | 6维评分：{"onboarding_clarity": 3, "core_loop_satisfaction": 2, "controls_responsiveness": 2, "economy_monetization_fairness": 3, "difficulty_pacing": 3, "retention_replayability": 2}
- 摘要：本地存档写入半截崩溃后再次进游戏直接 SyntaxError 卡死在启动页，零氪老号无法降级进入。
  - `[v2.0.0 | scene_07 | 4800ms]` 读取截断 JSON 存档触发 bootStatus=crashed (SyntaxError)，缺少自动回退默认档案或云端拉取机制。
- 建议：对 localStorage 反序列化做 try/catch 降级恢复默认档案，保证 0 启动白屏。（回归核验 `v2.1.0`）

### EVAL-08 — `v2.0.0` / `scene_08` (`mobile_touch`, 3.00/5)
- 种子 `SB-08-5862` | 时长 104000ms | 严重度 `P1` | 6维评分：{"onboarding_clarity": 4, "core_loop_satisfaction": 2, "controls_responsiveness": 3, "economy_monetization_fairness": 3, "difficulty_pacing": 3, "retention_replayability": 3}
- 摘要：激战正酣时趁炮塔刚开完火点击升级，结果升到 2 级后 DPS 居然变成 0，直接把防线打穿。
  - `[v2.0.0 | scene_08 | 48200ms]` midCooldown=true 状态下升级激光塔花费 120G，但面板有效 DPS 跌至 0 而非 45。
- 建议：升级时直接写入目标等级数值并清除旧冷却脏标记。（回归核验 `v2.1.0`）

### EVAL-09 — `v2.0.0` / `scene_09` (`mid_high_spender_sim`, 3.17/5)
- 种子 `SB-09-5973` | 时长 95000ms | 严重度 `P0` | 6维评分：{"onboarding_clarity": 4, "core_loop_satisfaction": 4, "controls_responsiveness": 3, "economy_monetization_fairness": 1, "difficulty_pacing": 4, "retention_replayability": 3}
- 摘要：赛季通行证领奖动画期间连点两次居然领到双份 400 星晶，属于高危线上刷钻事故。
  - `[v2.0.0 | scene_09 | 59300ms]` 对 Tier 1 通行证在动画帧内连续点击两次领取，gems 由 0 涨至 400，duplicateClaimCount=1。
- 建议：领取接口与本地状态机均采用档位级幂等锁，二次点击恒为无操作。（回归核验 `v2.1.0`）

### EVAL-10 — `v2.0.0` / `scene_10` (`hardcore_strategy`, 2.67/5)
- 种子 `SB-10-6084` | 时长 148000ms | 严重度 `P1` | 6维评分：{"onboarding_clarity": 3, "core_loop_satisfaction": 2, "controls_responsiveness": 4, "economy_monetization_fairness": 2, "difficulty_pacing": 2, "retention_replayability": 3}
- 摘要：第 10 关重甲首领护甲 40 高于 1 级塔 25 攻击，打一发居然给首领回血 15 点，同时高金币利息未封顶导致滚雪球失控。
  - `[v2.0.0 | scene_10 | 62100ms]` 用 25 ATK 攻击 40 护甲首领，Boss HP 从 1000 反升至 1015（negativeDamageHeal=true）。
  - `[v2.0.0 | scene_10 | 71500ms]` 持有高额金币通关后利息直接发放超 50G 上限（实发 120G），后期经济彻底膨胀。
- 建议：伤害公式强制下限 >=1，波次利息严格封顶 50G。（回归核验 `v2.1.0`）

### EVAL-11 — `v2.0.0` / `scene_11` (`mobile_touch`, 2.83/5)
- 种子 `SB-11-6190` | 时长 126000ms | 严重度 `P0` | 6维评分：{"onboarding_clarity": 3, "core_loop_satisfaction": 3, "controls_responsiveness": 2, "economy_monetization_fairness": 3, "difficulty_pacing": 3, "retention_replayability": 3}
- 摘要：暗夜磁暴关的 -20% 射程减益切回第 3 关后竟然还留着，且快速拖拽居然能把炮塔直接插在怪行进路径上。
  - `[v2.0.0 | scene_11 | 77100ms]` 快速拖拽建塔至路径格 P1 绕过了路径占用校验，pathBlockedInvalid=true。
  - `[v2.0.0 | scene_11 | 83400ms]` 从 scene_11 切回 scene_03 后 rangeMultiplier 仍残留为 0.8，导致常规关变相变难。
- 建议：建塔严格校验白名单合法槽位，切关强制以目标关卡配置覆盖环境倍率。（回归核验 `v2.1.0`）

### EVAL-12 — `v2.0.0` / `scene_12` (`first_day_novice`, 2.67/5)
- 种子 `SB-12-6299` | 时长 152000ms | 严重度 `P0` | 6维评分：{"onboarding_clarity": 3, "core_loop_satisfaction": 2, "controls_responsiveness": 3, "economy_monetization_fairness": 3, "difficulty_pacing": 3, "retention_replayability": 2}
- 摘要：终关满血 10/10 过关竟然只判 2 星，而且结算瞬间点重玩直接把关卡状态搞成 desynced 异常。
  - `[v2.0.0 | scene_12 | 90200ms]` 10/10 无伤通关仅获得 2 星，新手根本无法凑齐章节满星奖励宝箱。
  - `[v2.0.0 | scene_12 | 94100ms]` 在结算动画帧内点击重试触发 status=desynced 与 victoryStateCorrupted=true。
- 建议：满星条件改为 lives >= maxLives，结算窗口加原子锁定直至确认弹窗。（回归核验 `v2.1.0`）

### EVAL-13 — `v2.1.0` / `scene_05` (`mid_high_spender_sim`, 4.67/5)
- 种子 `SB-05-5539` | 时长 88000ms | 严重度 `P3` | 6维评分：{"onboarding_clarity": 5, "core_loop_satisfaction": 4, "controls_responsiveness": 5, "economy_monetization_fairness": 5, "difficulty_pacing": 4, "retention_replayability": 5}
- 摘要：v2.1.0 热修后抽卡与通行证体验完全达到商业上线标准：SSR 保底进度透明准确且防连点双领彻底生效。
  - `[v2.1.0 | scene_05 | 36200ms]` 十连仅出 SR 后顶部“SSR保底”准确递增至 10/50，消除付费信任顾虑。
- 建议：后续可在抽卡页补充历史 50 抽明细记录弹窗提升合规透明度。（回归核验 `v2.1.0`）

### EVAL-14 — `v2.1.0` / `scene_10` (`f2p_longterm`, 4.67/5)
- 种子 `SB-10-6084` | 时长 118000ms | 严重度 `P3` | 6维评分：{"onboarding_clarity": 4, "core_loop_satisfaction": 5, "controls_responsiveness": 5, "economy_monetization_fairness": 5, "difficulty_pacing": 4, "retention_replayability": 5}
- 摘要：v2.1.0 经济与数值曲线回归稳定：护甲最低 1 点保底伤害符合直觉，利息严格 50G 封顶，零氪通关节奏舒适。
  - `[v2.1.0 | scene_10 | 51400ms]` 1 级塔打 40 护甲首领稳定扣 1 点血不回血，波次结算利息精确封顶 50G。
- 建议：建议在第 10 关前新增高护甲机制图标提示，引导零氪提前升级脉冲破甲塔。（回归核验 `v2.1.0`）

### EVAL-15 — `v2.1.0` / `scene_12` (`first_day_novice`, 4.67/5)
- 种子 `SB-12-6299` | 时长 115000ms | 严重度 `P3` | 6维评分：{"onboarding_clarity": 5, "core_loop_satisfaction": 5, "controls_responsiveness": 5, "economy_monetization_fairness": 4, "difficulty_pacing": 4, "retention_replayability": 5}
- 摘要：v2.1.0 终关完整回归零瑕疵：满血稳拿 3 星、结算并发重玩安全锁定，全 12 关达到可商业化买量投放水准。
  - `[v2.1.0 | scene_12 | 68900ms]` 10/10 生命通关准确授予 ★★★，连续点击重玩无状态损坏，整体体验流畅可信。
- 建议：建议增加每日无尽排行榜与通关阵容一键复制功能以拉升次日与七日留存。（回归核验 `v2.1.0`）
