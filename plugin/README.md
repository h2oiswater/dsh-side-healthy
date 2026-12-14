# 工位活动 · Desk breaks

在 DSH 会话中打开右侧栏，点标签栏的「＋」，选择「工位活动」。也可从右侧栏的工具指南打开。面板提供 11 项活动，包括起身短走和 10 项轻柔的工位动作。点首页的「现在活动」随机抽取一项，或打开「全部活动」，在想做的项目上点「开始」。开始后在当前活动中跟练，完成或结束后回到首页。短走可计时，其他动作提供文字步骤和可主动播放的静音示范。

首页主动抽取和每条新提醒共用最近一次随机结果。首次从 11 项里等概率抽取，之后从其余 10 项里等概率抽取。手选活动或开始提示中抽好的活动时，最近一次随机结果保持原样。

提醒初始关闭。在「提醒设置」中选择适用星期、工作时段和 30、45 或 60 分钟的间隔，再开启提醒。到点时，有焦点且显示会话的窗口会收到抽中动作的静音提示，输入焦点保持原位。点提示中的「现在活动」会打开当前会话的右栏并开始该动作。也可以点「10 分钟后」或「跳过」。延后时间仍在当段工作时段内时，同一条提醒会带回抽中的活动。如果延后时间已到当段结束时间或更晚，下个工作时段会按设定的间隔重新计时并抽取。

设置、当前活动、最近随机抽中的活动和提醒状态保存在当前页面来源的浏览器存储中。切换会话、关闭右栏或刷新后仍可继续当前活动。

## 安装与更新

要求 DSH Desktop `0.3.0-rc.1` 或更高的 `0.3.x`。npm 包名为 [`dsh-side-exercise`](https://www.npmjs.com/package/dsh-side-exercise)，源代码与界面截图在 [h2oiswater/dsh-side-healthy](https://github.com/h2oiswater/dsh-side-healthy)。

从 npm 安装时，在 DSH 的 **插件 → 添加插件** 填入 `dsh-side-exercise`。如果界面只接受本地路径，在仓库的 `plugin` 目录运行 `npm pack`，再用生成的 `.tgz` 绝对路径安装。也可以直接粘贴本目录的绝对路径；本目录已包含预构建文件 `dist/client.js`。

修改源码后，在本目录运行 `npm ci` 和 `npm run build`。对于已经链接到同一目录的组合包，构建会更新 DSH 加载的预构建文件。启用了客户端热更新的 Web 组合会重新发送新版本的客户端文件。如果页面仍显示旧界面，刷新后再打开右栏。插件管理操作报告「需要重启」时，重启 DSH。

## 试用

1. 在首页点「现在活动」，跟练后点「完成」，再抽一次，核对相邻两次随机动作不同。打开「全部活动」，点一项椅上动作的「开始」，查看文字步骤和静音示范。结束后回到首页，再从「全部活动」开始「起身短走」，试用倒计时。
2. 要在一分钟内试到提醒，打开 DSH 页面开发者工具，在 Console 执行 `await window.dshSideExerciseDebug.setMinuteInterval(true)`。可用 `window.dshSideExerciseDebug.status()` 查看锁、会话及调试档状态。
3. 在「提醒设置」中选择覆盖当前时间且还有至少 11 分钟的星期和时段，开启提醒并保存。关闭右栏，把焦点放回会话输入框，等约一分钟。确认提示出现时输入焦点未移动。可点「10 分钟后」，核对再出现的提示仍是同一动作。点提示中的「现在活动」，核对打开的动作与提示一致。
4. 同源开第二个窗口，确认两边下次提醒时间相同。切换窗口或刷新，同一到期点只由一个窗口展示，已显示的提示刷新后不会重新弹出。缩窄右栏，检查操作按钮和步骤仍可使用。
5. 试用完执行 `await window.dshSideExerciseDebug.setMinuteInterval(false)`，恢复设置中保存的正式间隔。调试开关在当前页面来源保存并跨窗口共享。

自动提醒需要可写的本机浏览器存储和 Web Locks。锁不可用时，面板会报告自动提醒停用。此时手动活动仍可用，同源窗口之间仍会同步已保存的改动，同时操作可能覆盖彼此。浏览器存储不可用时，手动活动只在当前页面有效。关闭应用后没有提醒。

## 动作来源

源码 `activities.js` 中的 `ACTIVITY_SOURCES` 逐项记录参考资料。文字步骤根据这些说明编写，示范为本插件原创。

- 起身短走。 [加拿大职业健康与安全中心（CCOHS）工位活动指南](https://www.ccohs.ca/oshanswers/ergonomics/office/stretching.html#section-2-hdr)
- 轻柔转肩和下巴轻收。 [CCOHS 颈肩活动](https://www.ccohs.ca/oshanswers/ergonomics/office/stretching.html#section-4-hdr)
- 颈侧伸展。 [剑桥大学医院 NHS 脊柱活动与伸展练习](https://www.cuh.nhs.uk/patient-information/spinal-range-of-movementstretching-exercises/)
- 肩胛轻收。 [剑桥大学医院 NHS 肩胛稳定练习](https://www.cuh.nhs.uk/patient-information/scapular-stabilisation-exercises/)
- 横臂伸展。 [美国骨科医师学会（AAOS）肩部动作指南](https://www.orthoinfo.org/bodypart/shoulder/rotator-cuff-and-shoulder-conditioning-program/)
- 左右转头、坐姿转体、坐姿抬膝及坐姿踝屈伸。 [英国国民医疗服务体系（NHS）坐姿练习](https://www.nhs.uk/live-well/exercise/sitting-exercises/)
- 椅子坐站。 [NHS 力量练习](https://www.nhs.uk/live-well/exercise/strength-exercises/)

## 许可

MIT。插件代码与原创示范插图以 MIT 许可发布；调研文档引用的第三方资料保留其原始许可。
