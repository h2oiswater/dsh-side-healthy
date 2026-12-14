# Open Exercise 项目与办公室工位动作素材调研

用户后来确认指定项目为 DuarteSantos8/openGym。本文保留为其他素材来源的参考。当前选型见[工位活动插件可行性方案](<feasibility.md>)。

核验日期为 2026 年 11 月 30 日（香港时间）。仅凭简称无法锁定唯一仓库。我把「寻找有动作示范素材的开放数据库」作为判断线索，把仓库名完全匹配的结果单独列出。GitHub 动作文件链接固定到核验过的提交。素材格式按原始文件响应、发布方目录或播放器标记核对。

## 最可能的仓库和其他候选

| 仓库 | 匹配线索与许可结论 |
| --- | --- |
| **OpenExerciseBase/OpenExerciseBase-Database** | **有动作素材这一线索下最可能。** GitHub 简介称其为 “Exercise database for the Open Exercise Database project”，项目官网直接指向此仓库。`main` 收录经过项目审核的条目，固定提交的索引含 191 项。每项有 JSON，相关静态图片存放在 `images/`，当前 schema 只有图片字段，视频列为未来扩展。数据库按 **CC BY-NC 4.0** 发布，权利人声明为 Ludwig Boltzmann Institute for Digital Health and Prevention。网站平台代码另用 Apache 2.0 + Commons Clause，附有针对销售软件及主要由其功能提供价值的收费服务的限制。 [仓库][oed] · [官方文档][oed-doc] · [固定索引][oed-index] · [数据许可][oed-lic] · [网站代码许可][oed-web] |
| **daceilo/OpenExercise** | **名称完全匹配。** GitHub 元数据标示 2012 年创建。README 只描述计划中的动作和训练计划系统，核验的根目录未见 `LICENSE`，未发现可逐项核验授权的媒体库。公开可见并不能证明取得再发行权。 [固定仓库树][exact] · [README][exact-readme] · [GitHub 授权说明][github-license] |
| **rfivesix/OpenExerciseDB** | 近名的力量训练文字数据库，源自 wger，发布 YAML／SQLite，README 记载 868 个有效条目。数据发布许可为 CC BY-SA 4.0，构建工具 MIT，上游条目保留原始许可与作者。经核验的发布说明主要是动作资料与分类，未确认其为独立图片或视频授权来源。 [仓库与 README][rf] · [许可范围][rf-lic] |
| **Cawlumm/open-exercise-db** | 近名的社区数据库，提供 API 和静态快照。代码 MIT，项目新数据声明 CC0。首批动作及图像来自 `yuhonas/free-exercise-db`，README 说明导入项保留各自的 `license` 与 `source_url`，复用时应回查。 [仓库与来源说明][caw] · [代码许可][caw-code] · [数据许可][caw-data] |
| **Glowupp-app/open-exercisedb** | 近名的 JSON 动作数据集，README 说明数据适用 MIT，原始许可要求副本或重要部分保留版权与许可通知。根目录和 README 未展示独立媒体库。 [仓库][glow] · [MIT 原文][glow-lic] |
| **hitmanrepo/open-exercise-illustrations** | 名称带 Open Exercise，且直接提供 415 个动作的静态 WebP。发布方声明 **CC0 1.0**，画面为 AI 生成人偶，并说明图像未经合格教练或医疗专业人员审核。 [固定仓库树与 README][hit] · [CC0 原文][hit-lic] |
| **bryllim/workout-guide** | 标题不同，描述明确提到开放动作插图。代码与文档 MIT，**插图 CC BY-SA 4.0**，包含 Everkinetic 原作及 Bryl Lim 增补和改作。每项可有三张静态 SVG。 [仓库与 README][bryl] · [代码许可][bryl-code] · [插图许可][bryl-lic] · [署名][bryl-credit] |
| **yuhonas/free-exercise-db** 与 **wrkout/exercises.json** | 另一组常见结果。前者重构后者，README 自称开放公有领域数据集，并提供动作 JPG，两个仓库的根许可都是 Unlicense。该文本使用 “software” 表述。逐张素材仍应核实拍摄者、上游原件和人物授权。下表有一个实际缺证例子。 [Free Exercise DB][yuh] · [下游许可][yuh-lic] · [上游 README][wrk] · [上游许可][wrk-lic] |
| **wger-project/wger** | 开源健身管理器和动作 Wiki，代码 AGPL-3.0-or-later，动作资料按条目采用不同 CC 许可。比如动作 713 的 API 给出文字作者 Dexter、CC BY-SA 3.0，且 `images`、`videos` 均为空。 [仓库许可说明][wger] · [动作 713 API][wger-wall] |

另查了最容易被误读为可直接取用视频的两个项目。`luisaraujoc/free-exercise-db-api` 的 README 把 MIT 许可明确用于代码与动作元数据，同时说明录像购自广告供应者，项目方不确定供应者的原始来源。远程 MP4 和封面 JPG 不能据此认定可再分发。`hasaneyldrm/exercises-dataset` 的许可明确排除 `images/` 与 `videos/`，这些媒体属于 Gym visual，仓库获得的许可不会随克隆转给使用者。 [前者 README 与视频来源][luis] · [MIT 原文][luis-lic] · [后者媒体例外][hasan]

## 工位动作与逐项素材

坐姿动作使用稳固、无轮、不会滑动的椅子。需要伸腿或伸臂时先挪开桌下或两侧障碍。动作慢一些，做到舒适范围，出现疼痛或不适就停。站立动作需要相应的空位。 [NHS 坐姿指南][nhs-sit] · [NHS 力量动作指南][nhs-strength] · [NHS 视频安全说明][nhs-vid]

| 动作 | 工位做法与设备 | 已核验素材、格式与权利 |
| --- | --- | --- |
| **坐姿交替抬膝** | 稳固无轮椅。坐近椅前缘，躯干直立，慢抬一膝，再放脚换边。膝盖抬到能保持坐姿稳定的高度，避开桌沿。 | OpenExerciseBase 单张 PNG。条目记录图源为 AI，审核状态 `accepted_with_edits`，适用项目 CC BY-NC 4.0。另有 NHS 同类动作的真人 JPG，仅链接原页观看。 [JSON][march-json] · [PNG][march-png] · [数据许可][oed-lic] · [NHS JPG][nhs-march] · [NHS §3.5][nhs-terms] |
| **颈侧伸展** | 可坐可站，无专用器材。肩放松，下巴朝前，耳朵轻向同侧肩靠近，缓慢回中再换边。 | OpenExerciseBase 单张 PNG，条目记录图源为 AI，审核状态 `accepted_with_edits`，适用 CC BY-NC 4.0。 [JSON][neck-json] · [PNG][neck-png] · [数据许可][oed-lic] |
| **坐姿转体** | 稳固无轮椅。两脚着地，双臂交叉触肩，髋保持朝前，上身慢转至舒适范围再回中换边。 | NHS `Upper-body twist` 真人 JPG，有文字步骤。人物图像在 NHS 条款 §3.5 的排除范围内，当前只列观看链接。 [动作指南][nhs-sit] · [JPG][nhs-twist] · [NHS §3.5][nhs-terms] |
| **坐姿踝屈伸** | 稳固无轮椅及能伸腿的空位。扶住椅侧，抬起并伸直一腿，脚尖先向前，再勾回，随后换脚。 | NHS `Ankle stretch` 真人 JPG，有文字步骤。当前只列观看链接。 [动作指南][nhs-sit] · [JPG][nhs-ankle] · [NHS §3.5][nhs-terms] |
| **椅子坐站** | 稳固无轮椅及站立空位。坐近前缘，双脚踩实，上身稍前倾，靠双腿慢慢站起，再受控坐下。 | OpenExerciseBase 单张 AI PNG，`accepted_with_edits`，CC BY-NC 4.0。CDC 馆藏页将两页 PDF 标为 Public Domain。直链在本次检查中返回了 PDF 类型，但另一次请求返回 403，打开失败时可从馆藏页进入。若拆用单张图或标识仍应确认该元素的权利。NHS 另有真人流媒体视频，原站标记为 Brightcove 视频 `1763916272001`，当前只列观看链接。 [JSON][chair-json] · [PNG][chair-png] · [数据许可][oed-lic] · [CDC 权利页][cdc] · [PDF 原件][cdc-pdf] · [NHS 视频][nhs-chair-video] · [NHS §3.5][nhs-terms] |
| **墙面俯卧撑** | 固定墙面、防滑地面和约一臂空位。双手胸高扶墙，身体成一直线，屈肘靠近墙再推回。 | OpenExerciseBase 单张 AI PNG，`accepted_with_edits`，CC BY-NC 4.0。Open Exercise Illustrations 有 **两张 CC0 WebP**，展示起始和结束姿势，按 NHS 文字复核动作。NHS 另有真人流媒体视频，Brightcove `1763919379001`，当前只列观看链接。 [JSON][wall-json] · [PNG][wall-png] · [数据许可][oed-lic] · [WebP 起始][wall-start] · [WebP 结束][wall-end] · [CC0 原文][hit-lic] · [NHS 动作说明][nhs-strength] · [NHS 视频][nhs-wall-video] · [NHS §3.5][nhs-terms] |
| **横向拉伸肩部** | 无专用器材。坐稳或站稳，将一臂横过胸前，另一臂轻托，保持肩放松，再换边。 | Workout Guide 提供三张 512 × 512 透明 SVG 静态姿势。逐帧 manifest 均列作者 Bryl Lim 和 CC BY-SA 4.0，可商业复用。须署名、链接许可、标明改动，发布改作时采用相同或兼容许可。 [动作详情][bryl-shoulder] · [第 1 帧][bryl-1] · [第 2 帧][bryl-2] · [第 3 帧][bryl-3] · [逐帧元数据][bryl-manifest] · [插图许可][bryl-lic] |
| **坐姿伸腿外移** | 稳固无轮椅及侧前方空位。扶椅侧，伸一膝并勾脚，腿小幅外移、回中、放下，再换腿。 | Free Exercise DB 的 JSON 存在，两张 JPG 均可访问，仓库有 Unlicense 声明。上游核实到同名文字条目，但未证实这两张原照来源或出镜人授权，暂只作查证样本。 [下游记录][leg-json] · [JPG 0][leg-0] · [JPG 1][leg-1] · [上游条目][leg-upstream] · [下游许可][yuh-lic] |

NHS 原站播放器的 Brightcove 元数据列出 MP4、HLS 和 MPEG-DASH 三种来源。椅子坐站约 35 秒，墙面俯卧撑约 42 秒。视频的可用格式与播放链接已核实，公开再分发许可未取得。选入的 OpenExerciseBase 动作各只有一张 PNG，Workout Guide 的三帧及 CC0 起止帧均是静态图片。 [NHS 视频合集][nhs-vid] · [OpenExerciseBase 媒体字段][oed-doc] · [Workout Guide 文件说明][bryl] · [CC0 仓库文件说明][hit]

## 图片和视频如何采用

- **非商业演示**可优先用表中的 OpenExerciseBase PNG。保留发布者、动作名称、文件出处和许可链接，标明裁切或其他改动。公司内部、免费、带广告或作为付费服务一部分的场景按实际目的判断，商业使用向项目方取得许可。可用署名格式为「OpenExerciseBase，© 2026 Ludwig Boltzmann Institute for Digital Health and Prevention，动作名，CC BY-NC 4.0，原图链接，改动说明」。 [数据许可及 §2–3][oed-lic] · [CC BY-NC 摘要][cc-nc]
- **需要可用于商业场景的图**时，表中墙推 WebP 有 CC0 声明，肩拉伸 SVG 有明确的 CC BY-SA 4.0 资产许可。对后者保留原作与改作者信息，实际帧的血缘和改动可查 manifest。两套许可的权利范围以发布方有权授予的部分为限。 [CC0 说明][cc0] · [CC BY-SA 条款][cc-by-sa] · [Workout Guide manifest][bryl-manifest]
- **真人影像应另核人物和素材权利。** 即使摄影作品有开放许可，识别到人物的脸、声音、姓名牌、纹身、制服或背景仍可能涉及当地肖像、隐私、个人数据或代言规则。实际再分发前，确认发布者有权授权拍摄作品，以及相应的人物授权或其他合法依据是否覆盖拟用平台、范围和用途。宣传、商业使用、未成年人素材和可能暗示代言的用途尤其需要明确依据。顺带核查配乐、画面中的商标及第三方图像。无法补证时，保留原站观看链接或选用无人物识别问题的插画。AI 的来源标记也不等于授权真实人物肖像，发布前仍可检查显著相似的人物、商标或第三方元素。 [Creative Commons 人格与隐私权 FAQ][cc-person] · [NHS §3.5][nhs-terms] · [CC0 其他权利说明][cc0]

[oed]: https://github.com/OpenExerciseBase/OpenExerciseBase-Database
[oed-doc]: https://www.openexercisedatabase.at/documentation
[oed-index]: https://raw.githubusercontent.com/OpenExerciseBase/OpenExerciseBase-Database/d2e9058330bc477be1b1e51b9f9df788f963ac04/index.json
[oed-lic]: https://raw.githubusercontent.com/OpenExerciseBase/OpenExerciseBase-Database/d2e9058330bc477be1b1e51b9f9df788f963ac04/LICENSE
[oed-web]: https://raw.githubusercontent.com/OpenExerciseBase/OpenExerciseBase-Web-Platform/main/LICENSE
[exact]: https://github.com/daceilo/OpenExercise/tree/20e5294b7800d01d02fb7d61f9f9c1ba7c155e4e
[exact-readme]: https://raw.githubusercontent.com/daceilo/OpenExercise/master/README
[github-license]: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository
[rf]: https://github.com/rfivesix/OpenExerciseDB
[rf-lic]: https://raw.githubusercontent.com/rfivesix/OpenExerciseDB/main/LICENSE.md
[caw]: https://github.com/Cawlumm/open-exercise-db
[caw-code]: https://raw.githubusercontent.com/Cawlumm/open-exercise-db/main/LICENSE
[caw-data]: https://raw.githubusercontent.com/Cawlumm/open-exercise-db/main/DATA_LICENSE
[glow]: https://github.com/Glowupp-app/open-exercisedb
[glow-lic]: https://raw.githubusercontent.com/Glowupp-app/open-exercisedb/main/LICENSE
[hit]: https://github.com/hitmanrepo/open-exercise-illustrations/tree/2786aefa4b36a08faeca8114e0d1eb0af3ef6732
[hit-lic]: https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/LICENSE
[bryl]: https://github.com/bryllim/workout-guide
[bryl-code]: https://raw.githubusercontent.com/bryllim/workout-guide/main/LICENSE
[bryl-lic]: https://raw.githubusercontent.com/bryllim/workout-guide/main/LICENSE-ASSETS
[bryl-credit]: https://raw.githubusercontent.com/bryllim/workout-guide/main/ATTRIBUTION.md
[bryl-shoulder]: https://bryllim.github.io/workout-guide/exercises/cross-body-shoulder-stretch/
[bryl-1]: https://bryllim.github.io/workout-guide/frames/cross-body-shoulder-stretch/frame-1.svg
[bryl-2]: https://bryllim.github.io/workout-guide/frames/cross-body-shoulder-stretch/frame-2.svg
[bryl-3]: https://bryllim.github.io/workout-guide/frames/cross-body-shoulder-stretch/frame-3.svg
[bryl-manifest]: https://raw.githubusercontent.com/bryllim/workout-guide/aac599224bb9780305239607ef98540b7e0ce389/packages/workout-guide/manifest.json
[yuh]: https://github.com/yuhonas/free-exercise-db
[yuh-lic]: https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/LICENSE.md
[wrk]: https://github.com/wrkout/exercises.json
[wrk-lic]: https://github.com/wrkout/exercises.json/blob/master/LICENSE.md
[wger]: https://github.com/wger-project/wger#license
[wger-wall]: https://wger.de/api/v2/exerciseinfo/713/?format=json
[luis]: https://github.com/luisaraujoc/free-exercise-db-api#where-did-the-videos-come-from--they-were-revealed-to-me-in-an-ad
[luis-lic]: https://raw.githubusercontent.com/luisaraujoc/free-exercise-db-api/main/LICENSE
[hasan]: https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/LICENSE
[nhs-sit]: https://www.nhs.uk/live-well/exercise/sitting-exercises/
[nhs-strength]: https://www.nhs.uk/live-well/exercise/strength-exercises/
[nhs-vid]: https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan-how-to-videos/
[nhs-march]: https://assets.nhs.uk/nhsuk-cms/images/NHSC_hip-marching1.width-320.jpg
[nhs-twist]: https://assets.nhs.uk/nhsuk-cms/images/NHSC_0118_upper-body-twist.width-320.jpg
[nhs-ankle]: https://assets.nhs.uk/nhsuk-cms/images/ankle-stretch.width-320.jpg
[nhs-terms]: https://www.nhs.uk/our-policies/terms-and-conditions/
[nhs-chair-video]: https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan-how-to-videos/#1763916272001
[nhs-wall-video]: https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan-how-to-videos/#1763919379001
[cdc]: https://stacks.cdc.gov/view/cdc/59195
[cdc-pdf]: https://stacks.cdc.gov/view/cdc/59195/cdc_59195_DS1.pdf
[march-json]: https://raw.githubusercontent.com/OpenExerciseBase/OpenExerciseBase-Database/d2e9058330bc477be1b1e51b9f9df788f963ac04/exercises/EX-seated-marching-2364WRN2Q3TTBFTF3BCRXS0VHC.json
[march-png]: https://raw.githubusercontent.com/OpenExerciseBase/OpenExerciseBase-Database/d2e9058330bc477be1b1e51b9f9df788f963ac04/images/EX-seated-marching-2364WRN2Q3TTBFTF3BCRXS0VHC/image_1.png
[neck-json]: https://raw.githubusercontent.com/OpenExerciseBase/OpenExerciseBase-Database/d2e9058330bc477be1b1e51b9f9df788f963ac04/exercises/EX-upper-trapezius-neck-stretch-1JJB2C5S586XGGHZTZRPM23XR7.json
[neck-png]: https://raw.githubusercontent.com/OpenExerciseBase/OpenExerciseBase-Database/d2e9058330bc477be1b1e51b9f9df788f963ac04/images/EX-upper-trapezius-neck-stretch-1JJB2C5S586XGGHZTZRPM23XR7/image_1.png
[chair-json]: https://raw.githubusercontent.com/OpenExerciseBase/OpenExerciseBase-Database/d2e9058330bc477be1b1e51b9f9df788f963ac04/exercises/EX-chair-sit-to-stand-7QWZ974F6EBC5XQGNGQXACFFNW.json
[chair-png]: https://raw.githubusercontent.com/OpenExerciseBase/OpenExerciseBase-Database/d2e9058330bc477be1b1e51b9f9df788f963ac04/images/EX-chair-sit-to-stand-7QWZ974F6EBC5XQGNGQXACFFNW/image_1.png
[wall-json]: https://raw.githubusercontent.com/OpenExerciseBase/OpenExerciseBase-Database/d2e9058330bc477be1b1e51b9f9df788f963ac04/exercises/EX-wall-push-up-4142F3V3M07GQC9F8SH26B4VKX.json
[wall-png]: https://raw.githubusercontent.com/OpenExerciseBase/OpenExerciseBase-Database/d2e9058330bc477be1b1e51b9f9df788f963ac04/images/EX-wall-push-up-4142F3V3M07GQC9F8SH26B4VKX/image_1.png
[wall-start]: https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/wall-push-up/start.webp
[wall-end]: https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/wall-push-up/end.webp
[leg-json]: https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Chair_Leg_Extended_Stretch.json
[leg-0]: https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Chair_Leg_Extended_Stretch/0.jpg
[leg-1]: https://raw.githubusercontent.com/yuhonas/free-exercise-db/f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5/exercises/Chair_Leg_Extended_Stretch/1.jpg
[leg-upstream]: https://raw.githubusercontent.com/wrkout/exercises.json/master/exercises/Chair_Leg_Extended_Stretch/exercise.json
[cc-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc0]: https://creativecommons.org/publicdomain/zero/1.0/
[cc-by-sa]: https://creativecommons.org/licenses/by-sa/4.0/
[cc-person]: https://creativecommons.org/faq/#what-are-publicity-personality-and-privacy-rights
