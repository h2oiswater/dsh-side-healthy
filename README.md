# 工位活动 · desk breaks

[![npm](https://img.shields.io/npm/v/dsh-side-exercise.svg)](https://www.npmjs.com/package/dsh-side-exercise)
[![license](https://img.shields.io/github/license/h2oiswater/dsh-side-healthy.svg)](LICENSE)

DeepSeek Harness 右侧栏的久坐提醒与工位活动插件。到点弹出一条静音提示，随机或手选 11 项活动之一：起身短走、肩颈放松、坐姿活动或椅子坐站。每项 2–5 分钟，不打断当前输入。

![工位活动首页与到点提醒](docs/reminder.png)

## 这个项目是什么

长时间伏案工作容易忘记起身。这个插件在用户设定的工作时段里按间隔提醒一次，并把「现在活动」放在会话右侧栏：不用切换应用，不用离开当前会话，点一下就能跟练一个当场能做的动作。

- **11 项活动**：起身短走、轻柔转肩、下巴轻收、左右转头、颈侧伸展、肩胛轻收、横臂伸展、坐姿转体、坐姿抬膝、坐姿踝屈伸、椅子坐站。
- **随机与手选**：首页「现在活动」随机抽取一项，并避免与上一次连续重复；「全部活动」按动作类型浏览，直接开始想做的项目。
- **静音提醒**：可设置适用星期、工作时段和 30/45/60 分钟间隔。到点只显示一条非模态提示，提供「现在活动」「10 分钟后」「跳过」，不抢输入焦点。
- **跟练状态保留**：短走有 2/3/5 分钟倒计时；肩颈动作有文字步骤和可主动播放的 12 秒静音示范。切换会话、关闭侧栏或刷新后，当前活动仍可继续。
- **本机共享**：设置、当前活动和提醒状态保存在浏览器存储中，同一页面来源的多个窗口通过 Web Locks 协调，同一到期点只由一个前台窗口展示。
- **无摄像头、无网络请求**：不读取会话内容，不做坐姿检测，也不上传任何数据。

## 界面

### 首页

首页显示下次提醒倒计时，也可以立即开始一次活动。提醒初始关闭，开启后才会自动提示。

![首页](docs/home.png)

### 跟练页

每个动作包含准备姿势、动作步骤和舒适幅度提示。短走提供倒计时，其他动作提供原创的静音示范。

![轻柔转肩跟练页](docs/session.png)

### 全部活动

按「短走」「肩颈与上肢」「坐姿活动」「起身活动」分组浏览，点「开始」直接进入。

![全部活动](docs/library.png)

### 提醒设置

选择适用星期、起止时间与提醒间隔。开启提醒后，在时段内按设定的间隔提示。

![提醒设置](docs/settings.png)

## 安装

要求 DeepSeek Harness `0.3.0-rc.1` 或更高的 `0.3.x`。插件是 DSH bundle，需要同时提供 Host 与 Web Client 文件。

### 从 npm 安装

在 DSH 的 **插件 → 添加插件** 中填入 npm 包名：

```text
dsh-side-exercise
```

如果当前版本只接受本地路径，先下载 npm 压缩包（在仓库的 `plugin` 目录执行 `npm pack`）：

```sh
npm pack
```

然后在 **插件 → 添加插件** 中选择生成的 `dsh-side-exercise-0.3.0.tgz`。

### 从源码安装

```sh
git clone git@github.com:h2oiswater/dsh-side-healthy.git
cd dsh-side-healthy/plugin
npm ci
npm run build
```

构建后，在 **插件 → 添加插件** 中选择 `plugin` 目录的绝对路径。`plugin/dist/client.js` 已提交，直接使用仓库时也可以跳过构建。

安装或更新后，在会话右侧栏点「＋」，选择「工位活动」；也可以从会话头部的工具菜单打开。如果界面仍显示旧版本，刷新页面后再打开右栏。

## 使用

1. 打开右侧栏的「工位活动」，点「现在活动」随机开始，或在「全部活动」中手选一项。
2. 短走默认倒计时 2 分钟，可切换 3 或 5 分钟；其他动作按文字步骤跟练，需要时点「播放示范」。
3. 完成后点「完成」，回到首页重新计时；也可以点「结束」提前结束，不计为完成。
4. 展开「提醒设置」，选择适用星期、工作时段和间隔，开启提醒并保存。保存后从当前时刻起算下一个完整间隔。
5. 到点后会显示一条静音提示。点「现在活动」打开该动作；点「10 分钟后」延后同一条提醒并保留抽中的动作；点「跳过」从当前时刻重新计时。

提醒只在本机页面运行，关闭 DSH 后不会再提示。工作时段外、暂停或活动进行中都不会提醒。

## 提醒规则

- 开启、恢复提醒或修改间隔后，在工作时段内从当前时刻起算一个完整间隔；在时段外则从下个工作时段开始计算。
- 一次到期最多显示一条提示。提示停留 1 分钟，未操作则从原到期时刻起算下一轮。
- 「10 分钟后」只保留一个新的到期点；如果延后时间跨出工作时段，本次提醒取消，等下一个工作时段重新计时。
- 「完成」和「刚活动过」视为用户自报活动，从操作时刻重新计时；「提前结束」不计为完成，但同样会重算提醒。
- 刷新、休眠恢复或切回页面时，只补发仍在 5 分钟有效窗口内、尚未展示过的提醒；已展示的提醒不会重复弹出。

## 数据与隐私

- 设置、当前活动、最近抽中的动作和提醒状态保存在浏览器 `localStorage` 的 `dsh-side-exercise.state.v1` 键中。
- 多窗口同步使用 Web Locks。浏览器存储或 Web Locks 不可用时，面板会说明自动提醒已停用；手动活动仍可使用。
- 插件不发起网络请求，不读取会话内容，不申请摄像头或通知权限，也不上传数据。
- 本插件用于打断久坐、换换姿势，不提供医疗建议。出现疼痛或明显不适时应停止活动。首个版本不承诺预防或治疗肩颈腰背问题。

## 开发

```sh
cd plugin
npm ci
npm run build        # 重新生成 dist/client.js
node ../verify-poc.mjs   # 提醒状态机验收
npm pack             # 生成 npm 压缩包
```

目录结构：

```text
.
├── plugin/            # 可安装的 DSH bundle 与 npm 包
│   ├── client.js      # Web Client 入口
│   ├── panel.js       # 侧栏界面
│   ├── state.js       # 提醒状态机
│   ├── activities.js  # 活动内容与来源
│   ├── dist/client.js # 预构建产物
│   └── ...
├── docs/              # 界面截图
│   └── research/      # 产品需求与调研记录
└── verify-poc.mjs     # 提醒规则验收脚本
```

调试 1 分钟提醒：在 DSH 页面开发者工具 Console 执行 `await window.dshSideExerciseDebug.setMinuteInterval(true)`，测试完执行 `false` 恢复。可用 `window.dshSideExerciseDebug.status()` 查看当前锁、会话与调试状态。详细试用步骤见 [plugin/README.md](plugin/README.md)。

## 动作来源

动作说明参考职业卫生与公共医疗资料，示范为本项目原创。逐项来源记录在 `plugin/activities.js`，调研过程见 [医学调研](docs/research/medical-research.md)、[产品需求](docs/research/prd.md) 与 [openGym 调研](docs/research/opengym-research.md)。

- [加拿大职业健康与安全中心（CCOHS）工位活动指南](https://www.ccohs.ca/oshanswers/ergonomics/office/stretching.html)
- [剑桥大学医院 NHS 脊柱活动与伸展练习](https://www.cuh.nhs.uk/patient-information/spinal-range-of-movementstretching-exercises/)
- [英国国民医疗服务体系（NHS）坐姿练习](https://www.nhs.uk/live-well/exercise/sitting-exercises/)
- [美国骨科医师学会（AAOS）肩部动作指南](https://www.orthoinfo.org/bodypart/shoulder/rotator-cuff-and-shoulder-conditioning-program/)

插件代码与美术资源以 MIT 许可发布。调研文档中引用的第三方资料保留其原始许可与署名要求。

## English

**Desk breaks** is a DeepSeek Harness right-sidebar plugin that reminds you to step away from the desk and offers 11 short desk-friendly activities, including a timed walk, shoulder and neck mobility, seated movements, and sit-to-stand. Reminders are quiet, local-only, and configurable by workdays, work hours, and a 30/45/60-minute interval. The current activity survives sidebar changes and page reloads. No camera access, session content, or network calls are involved.

Install `dsh-side-exercise` from npm, or build `plugin/` and add its directory in DSH. Requires DeepSeek Harness `0.3.0-rc.1` or newer `0.3.x`.

## License

[MIT](LICENSE)
