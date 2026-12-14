# DSH 工位活动插件可行性方案

建议做一个小范围试用版。用户开启提醒后，默认每 30 分钟收到一次轻提示，能起身时先走动 2–3 分钟，也可以在右侧栏跟练一个简单动作。用真实办公场景验证，提醒时机和跟练说明是否让用户更容易离开座位，以及打断感是否可接受。

## 提醒间隔的依据

| 问题 | 证据与产品决策 |
| --- | --- |
| 办公室多久该休息？ | 对伏案和屏幕工作，可以把每小时 5–10 分钟的离屏休息或任务切换作为工作安排。有条件时站起来走动。首版不为此额外叠加第二组提醒。[中国国家卫健委职业健康发布会](https://www.nhc.gov.cn/xcs/c100122/202404/80313f7442784bab9affa4501684b005.shtml) · [英国 HSE](https://www.hse.gov.uk/msd/dse/work-routine.htm) · [加拿大 CCOHS](https://www.ccohs.ca/oshanswers/ergonomics/office/stretching.html) |
| 为什么试用 30 分钟？ | WHO 建议限制久坐并用身体活动替代部分久坐时间，具体间隔仍缺少统一依据。两项随机交叉试验分别采用每坐 30 分钟走 1 分 40 秒和 5 分钟，均观察到当日餐后血糖反应改善。首版的「30 分钟提醒、走 2–3 分钟」是为了降低执行门槛设定的可调默认值。提供 30、45、60 分钟和走 5 分钟选项。[WHO 指南](https://www.who.int/publications/i/item/9789240015128) · [Peddie 等人的试验](https://pubmed.ncbi.nlm.nih.gov/23803893/) · [Duran 等人的试验](https://doi.org/10.1249/MSS.0000000000003109) |
| 肩颈和腰背能承诺什么？ | 一项在较高风险办公人群中的试验发现，活动休息和变换姿势有助于减少新发颈痛和腰痛。2025 年 Cochrane 更新认为，工作休息对相关症状的总体证据确定性很低。面板文案用「起身走动」「活动肩颈」「换个姿势」，把健康目标放在打断久坐和减少同一姿势的持续时间上。[办公人群随机试验](https://www.sjweh.fi/article/3949) · [Cochrane 更新](https://doi.org/10.1002/14651858.CD012886.pub3) |

## 首版怎么用

1. 在右侧栏打开「工位活动」，选择提醒时段和间隔。面板显示下次提醒时间，也能主动开始一次活动。
2. 到点出现一条静音应用内提示，提供「现在活动」「10 分钟后」「跳过」。不自动展开侧栏。用户已起身时，可用「刚活动过」重新计时。
3. 默认卡片引导起身走几步，提供肩颈和坐姿选项。一次只展示一个动作、简短说明和图示或一段可主动播放的短视频。活动可随时结束。出现疼痛或明显不适时停止。[CCOHS 工位动作指南](https://www.ccohs.ca/oshanswers/ergonomics/office/stretching.html)

## 首批动作和媒体

指定参考项目是 DuarteSantos8/openGym。v1.4.5 的动作目录提供 WebP 静图和 MP4 动画。Gym visual 将这些素材授权给 openGym，独立 DSH 插件使用同一批媒体需要单独授权，直接引用原文件地址也不在该项目的许可范围内。Gym visual 公布的标准许可列有应用和网页展示，同时限制再分发。若希望把素材装进可下载的插件包，应向权利方确认使用和分发方式。[openGym 官方演示](https://opengym.ch/demo/) · [openGym 动作目录](https://github.com/DuarteSantos8/openGym/tree/v1.4.5/catalogue) · [openGym 媒体声明](https://github.com/DuarteSantos8/openGym/blob/v1.4.5/NOTICE.md#exercise-media-stills-and-animations) · [Gym visual 条款](https://gymvisual.com/content/3-terms-and-conditions-of-use)

| 动作 | 工位适配与素材 |
| --- | --- |
| 起身短走 | 默认动作。在工位周边或走廊轻松走动，使用文字和计时。[CCOHS 工位指南](https://www.ccohs.ca/oshanswers/ergonomics/office/stretching.html) |
| 转肩 | openGym `4395` 是无器械的站姿转肩。工位也可参考 CCOHS 的肩部活动指导，采用舒适幅度。[openGym 条目](https://github.com/DuarteSantos8/openGym/blob/v1.4.5/catalogue/exercises/4395.json) · [CCOHS 肩颈动作](https://www.ccohs.ca/oshanswers/ergonomics/office/stretching.html#section-4-hdr) |
| 下巴轻收 | 坐或站均可，无器械。openGym `3149` 可作目录参考，首版可按职业卫生资料自制图示。[openGym 条目](https://github.com/DuarteSantos8/openGym/blob/v1.4.5/catalogue/exercises/3149.json) · [CCOHS 肩颈动作](https://www.ccohs.ca/oshanswers/ergonomics/office/stretching.html#section-4-hdr) |
| 横臂拉伸 | 无器械。openGym `1980` 可作目录参考，Workout Guide 另有三帧 SVG，可按 CC BY-SA 4.0 署名复用，改编后按相同或兼容许可分发。[openGym 条目](https://github.com/DuarteSantos8/openGym/blob/v1.4.5/catalogue/exercises/1980.json) · [Workout Guide 插图](https://bryllim.github.io/workout-guide/exercises/cross-body-shoulder-stretch/) |
| 腰背换姿势 | 首版优先起身短走。openGym `3855` 是站姿脊柱屈伸，`0690` 是椅上髋部前倾，需要稳固椅子和桌前空间，可作为备选。[站姿条目](https://github.com/DuarteSantos8/openGym/blob/v1.4.5/catalogue/exercises/3855.json) · [坐姿条目](https://github.com/DuarteSantos8/openGym/blob/v1.4.5/catalogue/exercises/0690.json) · [CCOHS 背部与腿部动作](https://www.ccohs.ca/oshanswers/ergonomics/office/stretching.html#section-5-hdr) |

建议先做「短走」和「肩颈」两种卡片。首版可依据职业卫生资料独立撰写说明，并自制一段约 10–20 秒的静音转肩示范。空间受限时，可以保留椅上活动选项。openGym 自编说明、描述和译文适用 AGPL，部分源自 ExerciseDB 的动作名称、属性和步骤由项目标明为上游 MIT。使用原文时应逐项核验。[openGym 文字许可](https://github.com/DuarteSantos8/openGym/blob/v1.4.5/NOTICE.md#exercise-text-names-muscles-descriptions-instructions)

## 在 DeepSeek Harness 里怎么做

- 已在 DSH 0.2.2-rc.5 的运行时检查中确认右栏标签扩展点可用。现有右栏插件通过 `sidebarRightTabs.register` 声明标签，在 `sidebar.right.pane.tab` 注册内容，再从会话顶部快捷入口打开。工位活动沿用这个结构，做成并列标签。
- 面板随会话显示，提醒在根级 Client 上运行。关闭面板或切换会话后仍按同一到期时间工作。第一版以本机同一 Web 来源为范围，用本地偏好和共享到期时间。可用 Web Locks 让前台窗口在锁内认领同一个到期事件，实际支持情况以 DSH Desktop 验证为准。暂停、刷新、休眠恢复使用绝对时间和到期重算。页面回来最多显示一条仍有用的提醒，过期提醒不补发。[Web Locks](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API)
- 首版周期按用户开启、完成或重置计时估算，界面显示「距下次提醒」即可。设置和计时状态保存在本机，不需要摄像头、坐姿检测或读取会话内容。轻提示可挂在运行时已确认的根级 `shell.overlay`。应用关闭时没有应用内提醒。后台标签页计时可能被节流。若试用中普遍需要关闭页面后继续提醒，可由插件 Host 保存到期状态，再单独验证桌面通知交付与权限。DSH 内置 Schedule 的投递对象是 Agent 会话，因此应用内轻提示走插件自己的计时和呈现。[浏览器后台计时说明](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout#timeouts_in_inactive_tabs)

## 试用验收

- 关右栏、切会话、刷新或开两个窗口时，下一次提醒时间一致，同一到期点只出现一条提示。
- 能延后、暂停、跳过和重置。免打扰时段和休眠结束后，不连续弹出积压的提示。
- 窄栏下能看清动作，图片或视频不可用时仍有文字步骤。每项第三方素材可查到原始路径、作者和适用许可。
- 用一周试用观察用户自报的活动完成、延后和忽略的分布，以及反馈的打断感。据此判断 30 分钟是否太频繁，以及跟练图示是否比单独提醒更容易让用户采取行动。

## 调研记录

- [工间活动与肩颈腰的医学证据](<medical-research.md>)
- [openGym 动作素材及授权](<opengym-research.md>)
