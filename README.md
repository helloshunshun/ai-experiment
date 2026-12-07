# AI 谄媚对消费者信任与依赖校准的影响研究 · 实验平台

本项目为硕士论文《AI 谄媚对消费者信任与依赖校准的影响及引导反思研究》的在线交互实验平台（“小淘商城 / 小淘问问”仿真购物环境），已接入 Supabase 云端数据库自动收数。

## 1. 在线访问入口（GitHub Pages）

> 上线前请确保 `ai.html` 已更新为最新版，且仓库 **Settings → Pages** 已启用 `main / (root)`。

### 研究者测试入口（显示顶部调试与组别切换栏）
- **实验一测试**：https://helloshunshun.github.io/ai-experiment/ai.html?study=1&debug=1
- **实验二测试**：https://helloshunshun.github.io/ai-experiment/ai.html?study=2&debug=1

### 见数（Credamo）正式投放入口（隐藏调试栏）
- **实验一正式链接**：`https://helloshunshun.github.io/ai-experiment/ai.html?study=1&debug=0&uid=${uid}`
- **实验二正式链接**：`https://helloshunshun.github.io/ai-experiment/ai.html?study=2&debug=0&uid=${uid}`

---

## 2. 实验结构与 URL 参数说明

| 参数 | 可选值 | 说明 |
| :--- | :--- | :--- |
| `study` | `1` / `2` | `1` = 实验一（2×2 信任形成）；`2` = 实验二（1 练习 + 9 正式选品） |
| `debug` | `1` / `0` | `1` = 显示顶部研究者控制台与本地导出；`0` = 正式被试模式（默认隐藏） |
| `e1` | `1`–`4` | 可选，强制指定实验一组别（不传则自动随机分配） |
| `e2` | `1`–`4` | 可选，强制指定实验二组别（不传则自动随机分配） |
| `stim` | `A` / `B` | 可选，强制指定实验二品类平衡刺激集（不传则自动随机分配） |
| `uid` | 字符串 | 接收见数传入的被试 ID，用于跨表对齐合并 |

---

## 3. 云端数据接收（Supabase）

- **数据库表**：`public.study_records`（字段：`id`、`created_at`、`uid`、`study`、`completion_code`、`row_json`）
- **写入测试**：打开带 `?debug=1` 的链接 → 点击顶部 **“切换组别” → “发送云端测试记录”** → 前往 Supabase **Table Editor → `study_records`** 查看是否新增记录。
- **数据导出**：在 Supabase Table Editor 中直接导出 CSV，后续按 `uid` 与 `completion_code` 与见数问卷数据合并。

---

## 4. 见数（Credamo）投放核查清单

1. **项目互斥**：在见数后台开启实验一与实验二的跨项目互斥，避免同一被试重复参与。
2. **实验一前置题**：在实验一见数前置问卷中单独增加 **“AI 使用频率”** 控制变量题项。
3. **校验码回填**：在外部链接跳转题后设置填空题，要求被试回填网页生成的 `S1-...` / `S2-...` 校验码。
4. **分阶段收数**：先跑 40–50 人小样本预测试核查基准率与操纵检验，确定最终样本量后再全量投放；实验二按绝对达标积分规则发放绩效奖励。
