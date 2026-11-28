# 版本发布说明

## v0.7.0：科研工作台四入口（2026-11-28）

- 科研侧栏统一为「论文」「文档写作」「PPT」「竞赛」。论文默认打开文献库，论文写作和 CCF 投稿工具各有页签。文档写作汇集项目书、专利和软著。竞赛材料使用共用的 Word 和 PPT 工作区。
- 文档、论文写作、PPT 和竞赛材料共用参考资料选择。组会 PPT 单独选择团队母版，参考资料和页引用随工作副本保存。团队论文可用题名、文件名或仓库路径搜索，保留原仓库、相对路径和提交来源。
- 在 Windows DeepChat 1.0.5 的配套候选版中实测升级前的收藏、PDF、阅读笔记和旧项目，并用两篇团队 Git PDF、一份个人笔记和团队母版创建组会 PPT。重开后核对来源和第一页引用，再将同一篇论文从资料库带入已有项目书。两份原件的 SHA-256 保持一致。实拍和宿主依赖见[插件 PR #5](https://github.com/luoyan96/dsh-research-workbench/pull/5)和[宿主 PR #281](https://github.com/luoyan96/personal-agent/pull/281)。

## v0.5.1：WPS 后台编辑与窗口清理（2026-11-16）

修复文件工作台普通 AI 编辑、预览和下载期间 WPS 被显示、回合结束后仍遗留演示窗口的问题。本版基于 v0.5.0，使用独立 v0.5.1 标签和安装包；保留旧版标签及其资产。

### 复现与定位

在隔离数据目录上传合成单页 QA.pptx，要求将主标题 FISH-731 改成 FISH-732，保留副标题 QA SUBTITLE KEEP-UNCHANGED。旧代码的预览先以 `silent:true, show:false` 打开文件；随后 AI 的 `research_office_open` 采用全局默认 `silent:false, showOnOpen:true`，将同一隐藏文档显示出来。该文档从 Hidden 转入 Revealed，回合末 `settle` 不再关闭它；下载后切换页面仍留下窗口。预览和保存事务自身也没有释放动作，无 Agent 的纯预览不能依赖回合结束来清理。

修复在 `src/workbench/office-workspace.js` 按会话和完整路径强制后台工具参数，不修改全局偏好；`src/workbench/files.js` 为预览、保存添加目标文档释放。`src/office-background.cs` 经 `scripts/build-native-office.mjs` 生成原生 helper：只关闭拥有且未展示的文档，失败保存保留所有权以便恢复；只退出自己创建且已无文档的演示实例，已有演示进程不授予退出权限。完整路径也用于工具关闭权限，避免两个同名文件互相继承权限。显式打开的文件仍保留，未改动上游固定源码快照。

### 实测结果

环境：Windows，AcceptCat 0.10.115.0 自带 DSH 0.2.1-rc.3，WPS 演示文件版本 **12.1.0.29690**（COM 版本 12.0）。全部文件为本轮合成材料，原先由用户打开的文件由用户自行退出；未改动真实 profile。

| WPS 初始状态 | 成功 | 失败 | 取消 | 连续处理两次 | 切换页面 / 纯预览 |
|---|---|---|---|---|---|
| 无演示窗口、无 wpp.exe（允许 WPS 服务进程保留） | 通过 | 通过 | 通过 | 通过 | 通过 |
| 已打开已保存的合成用户文档 | 通过 | 通过 | 通过 | 通过 | 通过 |
| 已打开含未保存编辑的合成用户文档 | 通过 | 通过 | 通过 | 通过 | 通过 |

共 15 个实机用例、18 份下载产物，均在真实 WPS 重新打开，并核对实际主标题形状、副标题和上传原件摘要。成功与连续处理为 FISH-732，非法形状失败及纯预览仍为 FISH-731；取消用例在原生编辑已经执行、返回之前取消，报告 AbortError 并停止后续调用，已执行编辑保留为 FISH-732，不承诺回滚。各用例结束后无后台工作文档遗留，预存文档的内容及 Saved 状态保持原样。命令开始/结束的前台窗口句柄与原生窗口快照用于定位；冷启动后台用例未观察到前台切换。

另用官方 CLI 隔离安装候选包，运行真实 DSH 原生会话和本地确定性模型适配器，完成上传 → 调用 Office 工具 → 发送后立即返回聊天 → 切回 → 预览 → 保存下载；最终下载主标题为 FISH-732、副标题不变。主动点击「在 WPS / Office 中打开」可进入 WPS，此后刷新预览和离开页面不会误关它；测试结束时未保存的合成用户文档仍在，内容和未保存状态均保留。该验证覆盖真实 Agent loop，不代表在线模型的理解质量，也不构成微软 Office 的完整兼容矩阵。

`npm run check`：Node **103 通过 / 1 跳过**，上游 Office **34 通过 / 1 跳过**，合计 **137 通过 / 2 跳过**；包含真实 Windows C# helper 编译、会话隔离、取消、完整路径权限与预览/保存失败清理。实机记录位于工作区 `.runtime/wps-focus-20261116/`：`matrix-results.json`、`matrix-events.json`、`matrix-trace.json`、`sentinel-after-ui.json` 和 `workbench-fixed.jpg`；这些本机测试产物不进入插件包。

## v0.5.0：文献、科研竞赛与 SSH 服务器（2026-11-15）

本版在 v0.4.0 的 Office/WPS 文件工作区、论文编译和插件独立更新之上，统一加入以下三个原生入口：

- **文献**：arXiv 关键词、标题、作者和编号搜索，支持排序、分页与 24 小时缓存；本地收藏保留真实元数据与版本，按基础编号去重。宿主后台下载 PDF，内置 PDF.js 支持翻页、缩放、复制文字和离线缓存阅读；单篇/多选/全部收藏导出 BibTeX。模型共用同一套搜索、收藏和引用导出工具。暂不包含跨站聚合、订阅、评分或 Zotero。
- **科研竞赛**：运行时读取 ML Contests 的国际 AI、数据科学与会议挑战赛，区分报名和提交截止；支持平台、研究方向、关联学术会议和日期范围筛选、搜索及本机收藏。保留数据来源与获取时间，异常日期和离线缓存明确标示，不宣称覆盖所有学科。
- **SSH 服务器**：参考 Mimir，支持 Linux/POSIX 服务器管理、密码/私钥/Agent、主机指纹核对、GPU 探测、异步命令、持久化退出状态与日志，以及模型服务器工具。AI 提交命令走 DSH 原生 approval；凭据和主机信任在页面管理。超时、断网或停止跟踪不保证远端进程停止，不自动重复提交未知任务。本版不提供通用交互式终端或 SFTP。

### 验证与安装包

Windows 完整检查为 Node 94 通过 / 1 跳过，上游 Office 34 通过 / 1 跳过，合计 **128 通过 / 2 跳过**。新增 25 项测试覆盖竞赛日期与缓存、SSH 握手/主机信任/任务恢复、Atom 解析、版本归一化、收藏/离线恢复、引用转义、后台 PDF、字节范围、HTTP 鉴权和模型工具。

DSH 0.2.1-rc.3 隔离环境验证了真实赛事源、中文搜索、收藏刷新恢复、本机合成 SSH 服务的连接/GPU/任务日志，以及真实 arXiv 编号/标题/作者查询、PDF 阅读/翻页/缩放/文字提取和单篇/多篇 BibTeX 下载。覆盖 1280×720、800×900 和 600×900 布局。收藏和 PDF 缓存可跨宿主重启恢复；稳定页面未发现新模块警告或错误。停止测试宿主时，旧页面曾记录 DSH 会话恢复及请求取消错误，重新加载后功能正常。

发布包包含打包的 ssh2、PDF.js、XML 解析器及完整依赖许可，无运行时 npm 依赖；Mimir 的 MIT 署名保留。必须包含 lib/ssh-transport.js、lib/ssh-transport.NOTICES.txt、lib/literature-assets/、lib/literature-xml.js、对应 notices 和工作台模块。发布前执行完整检查、更新器归档校验和官方 CLI 隔离安装；GitHub 资产的大小与 SHA-256 必须与本地一致。

未替换 AcceptCat 真实 profile，未读取私人文献或访问实验室真实服务器。真实账号的模型任务质量、远程 GPU 实机与微软 Office 完整兼容矩阵仍需实际材料验收。

本节对应 dsh-research-workbench@0.5.0，GitHub 标签 v0.5.0；保留公开 v0.4.0、v0.3.3 及其资产。GitHub Release 与 npm 发布分开执行，npm Registry 尚未发布时不能使用 @latest 安装。

## v0.4.0：论文编译任务与日志恢复（2026-11-04）

编译 POST 返回 202 后由宿主管理任务，GET 可查询实际状态与日志；页面切换/刷新可恢复，支持停止、失败/超时记录、历史日志选择，保留上次成功 PDF。关闭宿主会停止进程，意外退出后的任务按宿主存活状态标为中断；不会把另一个仍运行的 DSH 的任务误标为中断。旧版本未保存的日志无法补回。

本地验证：`npm run check` 为 37 通过 / 1 跳过；9 项新增编译任务测试在 Windows 通过，覆盖真实子进程的后台执行、实时输出、断开请求、失败/超时/取消、宿主停止与恢复、其他宿主和鉴权。既有 Unix 脚本编译测试在 Windows 仍跳过；另用 AcceptCat 安装目录的真实 Tectonic 0.17.0 对隔离合成论文编译成功，PDF 与详细 main.log 均保留。`npm pack --dry-run`、`git diff --check` 通过。

浏览器使用内嵌浏览器、真实 React 插件组件及隔离 HTTP 服务，编译器为可控测试替身：验证切换到聊天再返回、刷新恢复、历史选择、跨论文状态、停止和 1536/1024 宽窗口，未发现浏览器警告或错误。此项不等同于现装 AcceptCat 的升级验收；测试未替换真实 profile 或读取私人论文。

## v0.4.0：本地文件工作区（2026-11-04）

三个成果入口改为「上传本地文件/模板 → 实际 Office 页面预览 + DSH 原生对话」。首版只处理 DOCX/DOTX 与 PPTX/POTX（80 MiB），不包含模板库和实验室共享入口；上传原件备份、工作副本、独立会话绑定和文件操作记录均独立保存。模板复制为普通 Office 工作文件，原版式及媒体部件保留；论文和 CCF 页面不重写。

新增 `/research-workbench/files` API、`research_file_current` 和原生 `conversation.content` Factory 的嵌入。发布包必须包含 `lib/workbench/files.js`、打入客户端的文件页面、Tabler 许可文本，宿主需具备 DSH 0.2.1-rc.3 的 Session reference 与 Conversation Factory API。

实机在独立 DSH_HOME/数据目录中执行，真实 WPS 处理合成文件，本地模拟 LLM 通过实际 Agent loop 调用工具。在线账号的任务理解与修改质量、微软 Office 兼容矩阵仍需另外验收。

## 发布到 GitHub

每个版本使用对应的不可覆盖标签及 tgz 资产。独立 Windows DeepSeek Harness 桌面版的 v0.7.0 安装方式：

```powershell
dsh plugin --profile desktop remove dsh-research-workbench
dsh plugin --profile desktop add "github:luoyan96/dsh-research-workbench#v0.7.0"
```

请在 Windows DSH 安装新版本前完全退出客户端。项目数据位于 `~/.dsh/research-workbench`，不在安装包目录下，升级不会删除已有成果。旧版结构化草稿保留原数据和 API，新界面不自动迁移为 Office 文件。

先更新 package.json、package-lock 和说明，完成检查与打包校验。PR 的 CI 通过后合并到 main，在合并提交创建对应版本标签和 GitHub Release，上传同版本的 tgz。验证 GitHub 返回的 SHA-256 摘要及大小与本地一致。npm 发布单独执行，Trusted Publisher 由包所有者配置。

## 第一次 npm 发布（仅包所有者操作）

在项目目录中运行：

```bash
npm ci --ignore-scripts
npm run check
npm pack --dry-run
npm login
npm publish --access public
```

发布前确认 `license: UNLICENSED` 是否符合你的分发意图。确认模块在 Windows DSH 上真正可用后，再发布到公共 npm。

在 npm 官网的包 Settings → Trusted Publishing 页面选择 GitHub Actions，填入：

- Owner: `luoyan96`
- Repository: `dsh-research-workbench`
- Workflow: `publish.yml`

后续更新版本号、推送 tag，例如 `v0.3.3`，不会自动触发发布：`publish.yml` 已改为 `workflow_dispatch` 手动触发，避免在 npm 未配置时每个 tag 都产生一次失败运行。配置好 Trusted Publisher 后，可在 Actions 页面手动运行该工作流。正式发布之前请确认 npm 项目名称归属及登录信息，**不要在聊天中提供 npm Token**。

## 可靠性和已知限制

`feat/integrate-native-office` 已完整纳入 @copylee/dsh-office 1.2.0（固定提交 2069af2），作为科研 bundle 的第二个原生组件；源码与许可证位于 vendor/copylee-office。发布前检查根 NOTICE、打包后的 SDK 许可文本、helper/OfficeHelper.cs、lib/native-office.js 和客户端模块均包含在 tgz 中；不要去执行或改动快照里的上游发布工作流。新增 npm devDependencies 仅用于构建/验证，运行所需库已打入 bundle，独立 Office 包不是运行依赖。

v0.4.0 已为本批编译、更新、Office 融合和文件工作区分配新版本号，不覆盖 v0.3.3。SDK/适配以 DSH 0.2.1-rc.3 为实测基线；原生 Office 仅在 Windows 上加载。Office/WPS 应用兼容限制沿用上游说明；微软 Office 完整三件套及带模型的真实账号长流程尚未验收。

v0.4.0 增加 GitHub Release 更新入口。后续每版须上传与标签版本一致的 tgz，确保 GitHub API 返回 `sha256:` digest。安装包大小上限 16 MiB；检查成功、下载成功、安装成功与重启后生效是不同状态。旧版须先手动安装一次带更新入口的版本；AcceptCat 自动补装仍需配套避免降级的客户端修复。

Windows 隔离实测：AcceptCat 自带 DSH 0.2.1-rc.3、全新 DSH_HOME 和科研数据目录；用包含更新代码且仅版本号为合成 0.3.2 的测试包，确认后下载公开 v0.3.3（59586 字节，SHA256 a7b0d4ac36b8c84d5b0e9ada056bc0569480a47adce9e8a53ed53cf248dc4ac1），DSH 原生安装实际成功，磁盘记录 `restart-required`。目标公开旧包尚无更新 UI，因此热加载后入口消失属此测试目标的预期限制；后续正式新版必须保留更新代码。自动恢复、摘要不匹配、双重确认、忙碌保护和状态持久化另有离线测试。不得把上述合成旧版本当作公开 0.3.2 的完整升级验收。

v0.4.0 已通过自动测试、OOXML 解包，以及隔离 Windows DSH/WPS 的实际预览、原生会话、保存下载和模拟模型工具链验收；模板副本另外验证原生编辑保存。只读工作副本会立即报错，后台收尾等待预览/保存事务完成。测试未替换实际账号 profile；用户应使用常用材料复核模型修改效果和最终版式。
