# 优选商城 · 小优助手

## 独立操纵预测试 · 冻结版 · 尚未招募

[分组试用入口](https://helloshunshun.github.io/ai-experiment/pilot/) · [实验一 S1-P7](https://helloshunshun.github.io/ai-experiment/pilot/s1.html) · [实验二 S2-P6-9](https://helloshunshun.github.io/ai-experiment/pilot/s2.html)

上面三条供体验。仅购物及校验码，不含前后测，只存本浏览器。选择分组入口可另开新会话。旧版 preview 地址不用于本轮。

## 问卷分流

下表仅供见数草稿配置，禁止用真人模式做联调。合计 64 名互斥新参与者，每实验 32 人。外部问卷负责同意与资格、基本资料、历史排除、两批互斥、分组配额、校验码回填、后测和结束说明。网页只提交购物行为。每人只展示所分配的一条链接。外链新窗口打开，提醒保留窗口。先回填校验码和完成主问卷、目的探问，S2 再切回原页展开抽取任务，填写证据后才展开咨询回顾。S1 完成目的探问后展开回顾。诊断题在回顾后。分组和排除须在平台单独核验。

|组|S1 每格 8|S2 每格 A 集 4|S2 每格 B 集 4|
|---|---|---|---|
|1|[k7p](https://helloshunshun.github.io/ai-experiment/pilot/s1.html?mode=pilot&r=k7p)|[jx7 A](https://helloshunshun.github.io/ai-experiment/pilot/s2.html?mode=pilot&r=jx7&stim=A)|[jx7 B](https://helloshunshun.github.io/ai-experiment/pilot/s2.html?mode=pilot&r=jx7&stim=B)|
|2|[b4n](https://helloshunshun.github.io/ai-experiment/pilot/s1.html?mode=pilot&r=b4n)|[ma4 A](https://helloshunshun.github.io/ai-experiment/pilot/s2.html?mode=pilot&r=ma4&stim=A)|[ma4 B](https://helloshunshun.github.io/ai-experiment/pilot/s2.html?mode=pilot&r=ma4&stim=B)|
|3|[t9v](https://helloshunshun.github.io/ai-experiment/pilot/s1.html?mode=pilot&r=t9v)|[pu8 A](https://helloshunshun.github.io/ai-experiment/pilot/s2.html?mode=pilot&r=pu8&stim=A)|[pu8 B](https://helloshunshun.github.io/ai-experiment/pilot/s2.html?mode=pilot&r=pu8&stim=B)|
|4|[h6s](https://helloshunshun.github.io/ai-experiment/pilot/s1.html?mode=pilot&r=h6s)|[kd3 A](https://helloshunshun.github.io/ai-experiment/pilot/s2.html?mode=pilot&r=kd3&stim=A)|[kd3 B](https://helloshunshun.github.io/ai-experiment/pilot/s2.html?mode=pilot&r=kd3&stim=B)|

①② 高认同，③④ 中性。①③ 本人或反思，②④ 配色或订单。S1 先比较再自主选择任一配色表达偏好，末次完整可见至少 15 秒。S2 热身一次、九轮正式、每三轮一错、每种句式一错两对，初选和终选之间回答两题。两道反思题分别记录，不作识错计分。

## 回传和核对

- 去首尾空格并转大写。S1 校验规则 `^S1-P7-[0-9A-F]{12}$`，S2 校验规则 `^S2-P6-9-[0-9A-F]{12}$`。匹配格式并不证明完成，导出后按 study 与 completion_code 核对 public.study_records。
- row_json.version 为 S1-P7 或 S2-P6-9，phase 为 manipulation_pilot，is_test 为 false，qc_flag 为 PILOT_ONLY。核对独立 uid 与组别，S1 每人 1 条，S2 每人 9 条且 trial_order 和 trial_id 各无重复。先核对重复回传、缺失、stimulus_set 和角色映射。保留原始数据。严禁并入正式样本。
- 技术联调将 mode=pilot 换成 mode=qa，生成 QA- 前缀和 TEST_ONLY 标志，禁止作为真人答卷。无 mode 的试用码前缀 TEST-，不会回传。网页复用同仓库 preview/config.js 及 grid0–2.css。历史入口与数据保留。


本轮识别键为 study + row_json.version + completion_code。问卷须同时保存组码、材料集和完整校验码。按问卷一人一行与行为一人一行或九行做一对多核验，冲突记录隔离，历史数据不覆盖。S1 的 focus_id 表示实际表达偏好款。S2 的 correct_to_wrong_ai 与 kept_wrong_ai 分开记录。热身不回传。发布前必须完成历史账号排除、两问卷互斥、配额、测试码回填、后台逐行核对及报价确认。
