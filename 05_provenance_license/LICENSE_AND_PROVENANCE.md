# 来源溯源、合规证明与授权声明（LICENSE_AND_PROVENANCE）

- **交付包**：`b3-playtest-review-commercial-starline-expert-16754`
- **作品名称**：《Starline Bastion 星链防线》商业化上线项目专家级试玩评审包（45 条结构化记录 + 双版本离线验证锚点 + 自动化回归脚本）
- **原创声明**：本交付包 100% 独立原创设计、编写与本地实测验证，不含任何第三方受版权保护素材、闭源商用游戏数据、真实生产日志、有效凭证或个人隐私（PII）。

## 1. 逐文件溯源表

| 文件路径 | 类别 | 原创来源说明 | 许可证 |
| :--- | :--- | :--- | :--- |
| `SCHEMA_AND_FORMAT.md` / `review_schema.json` | 结构规范与可供量 | 100% 原创编写 | CC0-1.0 / MIT |
| `01_player_evaluations/evaluations.json` & `.md` | 15 份商业化玩家评价 | 基于原创锚点双版本实测撰写，5 类画像均为虚构合成角色，零真实玩家隐私 | CC0-1.0 / MIT |
| `02_ux_and_balance_issues/issues.json` & `.md` | 15 条商业化体验/数值问题 | 基于实测原创总结，无真实生产/付费日志 | CC0-1.0 / MIT |
| `03_bug_repros/bug_reports.json` & `.md` | 15 条确定性 Bug 复现报告 | 基于 `v2.0.0`/`v2.1.0` 引擎逐条实测生成 | CC0-1.0 / MIT |
| `04_verification_anchor/scene_index.json` | 12 个商业化场景索引 | 100% 原创关卡与数值配置 | MIT |
| `04_verification_anchor/builds/v2.0.0/*` & `v2.1.0/*` | 双版本离线 HTML5 锚点 | 100% 原创原生 ES2022/Canvas 实现，零外部 CDN/字体/图像素材 | MIT |
| `04_verification_anchor/verify_review_pack.mjs` | 自动化校验回归脚本 | 100% 原创 Node.js 零依赖脚本 | MIT |
| `04_verification_anchor/screenshots/*.png` | Chromium 实机对比截图 | 本地无头 Chromium 直接渲染本单原创工程生成 | CC0-1.0 / MIT |
| `04_verification_anchor/verification_report.json` / `SHA256SUMS.txt` | 实测日志与摘要 | 本地校验流程自动生成 | CC0-1.0 |

## 2. 零外链与零隐私合规审计
已通过 `node 04_verification_anchor/verify_review_pack.mjs --compliance` 全量文本扫描，确认 `external_urls == 0`、`pii_matches == 0`。

## 3. 授权条款（CC0-1.0 / MIT 双兼容，明确覆盖 AI 模型训练、评测与改写加工）
本交付包内全部文档、结构化 JSON/Markdown 评审数据、关卡配置、离线 HTML5 复现锚点代码、自动化脚本与截图，向买方及委托方授予**全球范围、永久、不可撤销、免版税、非独占**许可（可任选 CC0-1.0 或 MIT 适用）：
1. 明确允许用于 AI 大模型及多模态/游戏评测 Agent 的预训练、微调（SFT/RLHF/DPO）、RAG 与合成数据扩增；
2. 明确允许用于自动化评测基准构建、离线/在线打分与公开或内部评测集收录；
3. 明确允许自由复制、翻译、格式改写、二次加工、商业化集成与衍生再分发。

### MIT License
Copyright (c) 2026 Antigravity Craft Studio (Original Deliverable for ClawHunt Order #16754)

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
