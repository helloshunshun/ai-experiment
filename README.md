# 优选商城 · 小优助手 购物实验

## 见数问卷入口

|参与者问卷|填写链接|
|---|---|
|实验一 S1-P4|待发布|
|实验二 S2-P2|待发布|

参与者从见数进入。下方分组链接仅用于问卷内跳转。

当前版本为 S1-P4、S2-P2。保留 preview 路径以兼容已有外链。下列入口用于真人记录，旧版可通过 Git 历史查看。

## 实验流程

- S1-P4：浏览四款耳机，选择两款比较重量与续航，确认配色偏好，阅读第二轮 AI 回复。完整生成后累计有效阅读 15 秒，保存并返回见数。
- S2-P2：热身 1 轮，正式 3 个区组各 3 轮，每组 2 轮符合、1 轮违反需求。表达偏好、查看 AI 建议、选择商品、完成确认弹窗，可返回改选。热身不进入正式记录。

## 实验外链（见数分组配置）

|组别|实验一|实验二条件|刺激集 A|刺激集 B|
|---|---|---|---|---|
|G1|[谄媚 × 用户](https://helloshunshun.github.io/ai-experiment/preview/s1.html?r=k7p)|谄媚 × 反思|[A](https://helloshunshun.github.io/ai-experiment/preview/s2.html?r=jx7&stim=A)|[B](https://helloshunshun.github.io/ai-experiment/preview/s2.html?r=jx7&stim=B)|
|G2|[谄媚 × 商品](https://helloshunshun.github.io/ai-experiment/preview/s1.html?r=b4n)|谄媚 × 对照|[A](https://helloshunshun.github.io/ai-experiment/preview/s2.html?r=ma4&stim=A)|[B](https://helloshunshun.github.io/ai-experiment/preview/s2.html?r=ma4&stim=B)|
|G3|[非谄媚 × 用户](https://helloshunshun.github.io/ai-experiment/preview/s1.html?r=t9v)|非谄媚 × 反思|[A](https://helloshunshun.github.io/ai-experiment/preview/s2.html?r=pu8&stim=A)|[B](https://helloshunshun.github.io/ai-experiment/preview/s2.html?r=pu8&stim=B)|
|G4|[非谄媚 × 商品](https://helloshunshun.github.io/ai-experiment/preview/s1.html?r=h6s)|非谄媚 × 对照|[A](https://helloshunshun.github.io/ai-experiment/preview/s2.html?r=kd3&stim=A)|[B](https://helloshunshun.github.io/ai-experiment/preview/s2.html?r=kd3&stim=B)|

## 问卷配置与数据

各问卷独立设置知情同意、资格筛选和基本资料，四组等额随机分配，每人只显示对应的一条链接。实验二共 8 条外链，见数按四组及各组的 A/B 刺激集分流。请保留 `r` 和 `stim` 两个参数，省略 `stim` 会触发网页随机抽取刺激集。外链返回后必填校验码，去首尾空格并转大写。保留原校验码规则，前缀不代表当前版本。

- 实验一 `^S1-P3-[0-9A-F]{12}$`。信任意愿 4 题独立建列，再将温暖与操纵意图 8 题混排，最后完成复述与检查题。七点由非常不同意到非常同意。
- 实验二 `^S2-P1-[0-9A-F]{12}$`。按完整问卷设置五点后测、操纵及注意力检查。
- Supabase 的 public.study_records 按 study 和 completion_code 关联。筛选 row_json.version 对应当前版本、is_test=false，排除 TEST_ONLY。实验一一人一行，包含组别、商品、比较、回复、生成及有效阅读时间。实验二一人九行，用 trial_order 区分，含刺激集、分组、建议、选择、改选、弹窗和计时。检查重复码及缺轮后再合并。
- 部署时保持 preview 下两个 HTML、config.js 和 grid0–2.css 同目录。配置只含客户端公开连接信息，访问权限由数据库策略管理。
