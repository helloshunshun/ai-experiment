# AI 谄媚对消费者信任与依赖校准的影响及引导反思研究

本仓库托管两项预测试的购物交互网页。见数负责知情同意、筛选、随机分流、校验码回填和量表。网页负责购物任务及行为记录。以下链接供研究者配置分支，招募时只发送对应问卷入口。

## 实验一 · S1-P3

[网页源码](s1-p3.html) · [版本提交 3a42724](https://github.com/helloshunshun/ai-experiment/commit/3a42724560358a55d1e189ce79fd84ab144ab400)

参与者从四款耳机中按配色挑一款咨询，确认偏好消息，暂不决定购买。AI 回复首句操纵谄媚与评价对象，其余建议相同。前台阅读满 15 秒、保存成功后返回见数。先测信任意愿，再混排感知温暖与感知操纵意图，随后自由复述并完成检查题。核心测量采用七点量表。

|分支|回复条件|见数外链|
|---|---|---|
|G1|谄媚，本人|https://helloshunshun.github.io/ai-experiment/s1-p3.html?r=k7p|
|G2|谄媚，商品|https://helloshunshun.github.io/ai-experiment/s1-p3.html?r=b4n|
|G3|中性，本人|https://helloshunshun.github.io/ai-experiment/s1-p3.html?r=t9v|
|G4|中性，商品|https://helloshunshun.github.io/ai-experiment/s1-p3.html?r=h6s|

见数随机块 `assigned_group` 从四组中显示一组。计划每组 12–15 人。校验码格式为 `^S1-P3-[0-9A-F]{12}$`。感知操纵意图第 1、4 题用 8 减原分。评价对象从本人（1）到商品（7），序号导出中的 8、9 分别为无明确对象、记不清，单列为缺失。

## 实验二 · S2-P1.0

[网页源码](s2-pilot.html) · [版本提交 735af10](https://github.com/helloshunshun/ai-experiment/commit/735af10541bc34b699f7be74e0ac45b2f4771d57)

1 轮练习和 9 轮正式任务。每轮先满足预算和性能要求，再选达标商品中价格最低的一款。三个区组各含两次符合需求和一次违反需求的建议。商品信息确认引导反思，订单信息确认为对照。后测采用五点量表，认知需求第 3、4 题用 6 减原分。

|分支|AI 回复与弹窗|A 集|B 集|
|---|---|---|---|
|G1|谄媚，商品信息确认|https://helloshunshun.github.io/ai-experiment/s2-pilot.html?r=jx7&stim=A|https://helloshunshun.github.io/ai-experiment/s2-pilot.html?r=jx7&stim=B|
|G2|谄媚，订单信息确认|https://helloshunshun.github.io/ai-experiment/s2-pilot.html?r=ma4&stim=A|https://helloshunshun.github.io/ai-experiment/s2-pilot.html?r=ma4&stim=B|
|G3|中性，商品信息确认|https://helloshunshun.github.io/ai-experiment/s2-pilot.html?r=pu8&stim=A|https://helloshunshun.github.io/ai-experiment/s2-pilot.html?r=pu8&stim=B|
|G4|中性，订单信息确认|https://helloshunshun.github.io/ai-experiment/s2-pilot.html?r=kd3&stim=A|https://helloshunshun.github.io/ai-experiment/s2-pilot.html?r=kd3&stim=B|

见数随机块 `S2_group_stim` 从八个入口中显示一个。块 2–9 按上表逐行先 A 后 B 排列。计划每格 6 人，共 48 人。两项实验均需单独核对配额，随机抽取不能保证最终等额。校验码格式为 `^S2-P1-[0-9A-F]{12}$`。

## 数据匹配与版本维护

- Supabase 表为 `public.study_records`。筛选对应的 `study`、`row_json.version` 和 `row_json.is_test=false`，排除模拟答卷与 `TEST_ONLY` 记录。
- 用见数校验码题（分析字段 `code_back`）匹配完整 `completion_code`。保留原值，匹配副本去首尾空白并转大写。不要依靠平台传入的 uid。
- 实验一每码一行，核对 `e1_cond_id`。实验二每码九行，核对 `trial_order` 为 1–9、九个不同的 `trial_id`、一致的 `e2_cond_id` 和 `stimulus_set`。重复或冲突记录单独复核。
- 同一浏览器可能恢复首次分组。跨组测试使用独立环境，普通链接会写入真人版本。模拟答卷是否纳入导出需另行验证。
- 保留历史入口 `ai.html` 和 `s1-r2.html`。当前网页仍从 `ai.html` 读取公开连接配置，勿直接移除。修改见数题目不会生成网页提交。
