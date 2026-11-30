# ai-experiment
小淘智选 · AI 购物助手导购与决策研究平台（部署与投放操作指南）

本项目为《AI 谄媚对消费者信任与依赖校准的影响及引导反思研究》的共享交互式电商导购行为实验平台，采用单文件纯静态架构（index.html），同时支持实验一（2×2 信任形成机制）与实验二（2×2 行为决策与依赖校准）的独立样本自动随机分配、全流程过程埋点及 Credamo（见数）外链投放与数据自动回传。

第一步：部署到 GitHub Pages（只需上传 1 个文件）

登录 GitHub，新建一个公开仓库（Public Repository），例如命名为 ai-experiment。

将实验平台 HTML 代码保存为 index.html（注意文件名必须为 index.html，编码选择 UTF-8），上传至该仓库根目录并提交（Commit）。

进入仓库顶部的 Settings → 左侧菜单 Pages：

在 Build and deployment → Branch 下拉框中选择 main（文件夹保持 / (root)），点击 Save。

等待约 1 分钟刷新页面，顶部会生成你的永久公网 HTTPS 网址，格式如下：

https://helloshunshun.github.io/ai-experiment/


第二步：用不同的“网址后缀”区分角色与实验

无需维护多份网页代码，基于同一个公网网址，通过附加不同的 URL 参数即可自动切换被试纯净界面与研究者调试后台：

1. 发给【实验一】被试的正式投放链接（隐藏控制台 + 自动随机分 4 组）

https://helloshunshun.github.io/ai-experiment/?study=1


界面效果：被试打开后完全看不到顶部黑色控制台，也无法手动切换实验或组别。

随机分配：系统自动将其随机分配进实验一的 4 个组别之一（谄媚 vs. 不谄媚 × 指向用户本人 vs. 指向所选商品）。

2. 发给【实验二】被试的正式投放链接（隐藏控制台 + 自动随机分 4 组）

https://helloshunshun.github.io/ai-experiment/?study=2


界面效果：被试打开后同样隐藏控制台与导出面板，直接进入 1 轮热身练习 + 8 轮正式选品任务。

随机分配与跨实验互斥：系统自动将其随机分配进实验二的 4 个组别之一（谄媚 vs. 不谄媚 × 有引导反思 vs. 无引导反思），并自动在浏览器本地记录已参与的实验阶段，防止同一被试做完实验一后又跨实验进入实验二。

3. 研究者自己测试、切组、看后台的【调试链接】

https://helloshunshun.github.io/ai-experiment/?debug=1


只要在网址后面加上 ?debug=1（或 ?admin=1），页面最顶部即会显示黑色研究者控制台，可随时点击“切换组别”体验任意实验条件、重置状态；完成全部作答后，结束页底部也会解锁“导出 CSV 数据表 / 导出全量 JSON”按钮及实时数据结构预览。

第三步：在见数（Credamo）投放时的设置说明

分批次独立招募：

招募实验一批次时，在 Credamo 外部链接中填写：

https://helloshunshun.github.io/ai-experiment/?study=1


招募实验二批次时，在 Credamo 外部链接中填写：

https://helloshunshun.github.io/ai-experiment/?study=2


被试 ID 自动追踪与校验码核验：

在 Credamo 开启“向外部链接传递被试 ID（uid）”功能，平台会自动提取并绑定该 uid。

被试完成全部任务后，结束页会生成专属完成校验码（实验一以 S1- 开头，实验二以 S2- 开头），支持被试一键复制校验码回填至 Credamo 核验发酬；若在链接中配置了 &return_url=...，页面亦会显示绿色跳转按钮自动携带校验码返回见数。

云端数据自动汇总（Webhook 接收接口）：

正式大规模招募前，建议配置飞书多维表格、集简云或 Supabase 的 Webhook 接收接口。

只需在 index.html 顶部 CLOUD_CONFIG.WEBHOOK_URL 中填入接口地址，或在投放链接末尾拼接 &webhook=你的接口地址（例如 https://你的用户名.github.io/ai-experiment/?study=2&webhook=https://...），每当有被试提交完成，系统便会自动将完整试次轨迹与问卷数据以 POST JSON 形式实时推送至云端表格。
