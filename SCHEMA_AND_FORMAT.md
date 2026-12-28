# B3 试玩评审·商业化上线项目·专家级交付包结构与格式说明

- **交付包标识**：`b3-playtest-review-commercial-starline-expert-16754`
- **评测对象**：原创商业化规格策略塔防与长线经营小品《Starline Bastion 星链防线》（`v2.0.0` 线上基线版 vs `v2.1.0` 热修回归版，共 12 个确定性场景 `scene_01`–`scene_12`，涵盖局内战斗、倍速/暂停、抽卡保底、赛季通行证、经济折旧/利息与存档容错）
- **交付类别**：游戏类评测素材——商业化上线项目·试玩评审（专家级），严格一单交一件。

---

## 1. 目录结构总览

```text
b3-playtest-review-commercial-starline-expert-16754/
├── SCHEMA_AND_FORMAT.md                  # 本文件：结构规范、字段字典、验证命令与可供量声明
├── review_schema.json                    # JSON Schema (Draft 2020-12) 统一结构校验规范
├── SHA256SUMS.txt                        # 全包 28 个受检文件 SHA-256 完整性校验清单
├── 01_player_evaluations/
│   ├── evaluations.json                  # 15 份 5 类商业化玩家画像评价（JSON）
│   └── evaluations.md                    # 15 份玩家评价可读报告
├── 02_ux_and_balance_issues/
│   ├── issues.json                       # 15 条商业化体验、留存与数值经济问题（JSON）
│   └── issues.md                         # 15 条问题分析与量化改版报告
├── 03_bug_repros/
│   ├── bug_reports.json                  # 15 条带种子与确定性操作序列的边界 Bug 报告（JSON）
│   └── bug_reports.md                    # 15 条 Bug 复现可读报告
├── 04_verification_anchor/
│   ├── scene_index.json                  # 12 个商业化场景索引（种子、经济、波次、标准通关序列）
│   ├── verify_review_pack.mjs            # 零依赖 Node.js 自动化 Schema/复现/合规校验脚本
│   ├── verification_report.json          # Node.js 与 Chromium 实机验证输出报告
│   ├── screenshots/                      # Chromium 实机对比截图（v2.0.0 vs v2.1.0）
│   └── builds/
│       ├── v2.0.0/                       # 离线零依赖 HTML5/Canvas 线上基线版（含 15 个确定性缺陷）
│       └── v2.1.0/                       # 离线零依赖 HTML5/Canvas 热修回归版（15 个缺陷全部修复）
└── 05_provenance_license/
    └── LICENSE_AND_PROVENANCE.md         # 逐文件原创溯源、零外链/零隐私证明与 AI 训练改写授权
```

---

## 2. 数据规模与字段规范（共 45 条结构化记录）

全部 45 条记录强制遵守 `review_schema.json` 公共定位字段，100% 关联到精确构建版本、场景 ID、关卡种子与毫秒时间戳：
- `record_id`（`EVAL-01..15`、`ISS-01..15`、`BUG-01..15`）
- `record_type`（`player_evaluation` / `ux_balance_issue` / `bug_repro`）
- `build_version`（`v2.0.0` / `v2.1.0`）
- `scene_id`（`scene_01`–`scene_12`，100% 命中 `scene_index.json`）
- `level_seed`（`SB-01-5101`–`SB-12-6299`）
- `timestamp_ms`（毫秒时间戳）、`persona`（5 类商业化画像：`first_day_novice`, `f2p_longterm`, `mid_high_spender_sim`, `hardcore_strategy`, `mobile_touch`）、`severity`（`P0`–`P3`）、`fix_verified_in`（`v2.1.0`）

---

## 3. 一键可复现验证命令（零 `npm install`、零外部依赖）

```bash
node 04_verification_anchor/verify_review_pack.mjs --schema
node 04_verification_anchor/verify_review_pack.mjs --repro
node 04_verification_anchor/verify_review_pack.mjs --compliance
node 04_verification_anchor/verify_review_pack.mjs --all
python3 -m http.server 8080
```

---

## 4. 同类可持续可供量说明（AC-3）

- **本单交付量**：1 套完整专家级「商业化上线项目·试玩评审」交付包，包含 **45 条结构化记录**（15 份 5 画像玩家评价 + 15 条商业化数值与留存体验问题 + 15 条确定性边界 Bug 复现报告）及配套双版本可运行验证锚点与自动化回归脚本。
- **可持续月度可供量**：基于同一标准化管线，可稳定持续供应 **15 套/月** 商业化上线规格试玩评审包，覆盖塔防策略、模拟经营、SLG、合成消除、卡牌构筑 5 大商业品类，每套均采用独立原创规则、数值经济模型与缺陷库，零重复。
