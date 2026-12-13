---
title: "Clash for Windows 停更现状与安全迁移指南：风险解析、残留清理与 Clash Verge Rev / v2rayN 替代方案"
seoTitle: "Clash for Windows停更说明与迁移教程：安全切换Clash Verge Rev与v2rayN｜机场地图"
description: "如实说明 Clash for Windows（CFW）上游归档停更的真实背景与安全风险，拆解为何不建议继续新装或手动替换内核续命，并提供从 CFW 备份订阅、卸载旧版服务模式、转换 Parsers 规则到平滑迁移至 Clash Verge Rev（mihomo）与 v2rayN 的完整实操手册。"
slug: "clients/clash-for-windows"
permalink: "/clients/clash-for-windows/"
category: "clients"
categoryLabel: "客户端教程"
pageType: "tutorial"
primaryKeyword: "Clash for Windows机场"
secondaryKeywords: ["Clash for Windows停更", "Clash for Windows替代", "CFW迁移Clash Verge", "Clash for Windows安全风险", "Clash机场客户端"]
directAnswer: "Clash for Windows（CFW）上游官方仓库已于 2023 年底归档删库并永久停止维护，因此绝对不再建议作为新装客户端或当前桌面主力。其停更后的历史版本既无法支持 VLESS Reality、Hysteria2 等现代机场抗封锁协议，也存在不再修复的旧版 Electron 安全风险，且搜索引擎中大量“CFW 中文新版官网”存在恶意捆绑投毒。现有用户无需重买机场，只需按步骤备份订阅链接、彻底卸载旧版系统服务，5 分钟内即可无痛迁移至活跃维护的 Clash Verge Rev（mihomo 内核）或 v2rayN。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: false
popular: true
platform: "Windows"
tags: ["Clash for Windows", "停更迁移", "Clash Verge Rev", "mihomo", "v2rayN", "安全提示"]
relatedPaths:
  - "/clients/clash-verge/"
  - "/clients/clash-meta/"
  - "/clients/v2rayn/"
  - "/clients/windows/"
  - "/tutorials/client-compatibility/"
  - "/tutorials/subscription-import/"
  - "/troubleshooting/subscription-failed/"
  - "/troubleshooting/connection-failed/"
references:
  - "Clash Verge Rev 官方仓库：https://github.com/clash-verge-rev/clash-verge-rev"
  - "mihomo 官方文档：https://wiki.metacubex.one/"
  - "v2rayN 官方仓库：https://github.com/2dust/v2rayN"
faqs:
  - question: "我电脑里现在还装着几年前下好的 Clash for Windows，目前还能连上网，必须马上换吗？"
    answer: "如果你的机场目前仍保留传统的 Shadowsocks 或 Trojan 节点，旧版 CFW 短期内确实还能勉强连通。但从账号安全、系统稳定和线路体验三个维度看，依然强烈建议尽早迁移：第一，旧版 Electron 与内核早已停止接收漏洞修复补丁；第二，越来越多机场主推 VLESS Reality 和 Hysteria2 节点，旧版 CFW 看不到也连不上这些更稳更快的新节点；第三，迁移到 Clash Verge Rev 只需要 5 分钟且零成本，没必要把主力电脑暴露在过期软件风险里。"
  - question: "百度或 Google 搜到的“Clash for Windows 2025/2026 最新汉化官网”能下载吗？"
    answer: "千万不要下载！CFW 原作者早在 2023 年 11 月就彻底停止开发并清空了官方 Releases，此后从未发布过任何新版。现在搜索引擎里打着“CFW 官方最新中文版”“CFW 汉化破解版”旗号的网站全都是山寨站，轻则弹出垃圾推广软件，重则直接往安装包里塞入窃取剪贴板加密货币地址、盗取浏览器 Cookie 的木马病毒。"
  - question: "从 Clash for Windows 换到 Clash Verge Rev，原来买的机场套餐需要重新买吗？"
    answer: "完全不需要重买！机场卖的是后端的代理节点与流量订阅，跟客户端软件本身无关。Clash Verge Rev 原生兼容原有 Clash 订阅链接，甚至能立刻解锁你机场里原本被 CFW 隐藏的新协议节点。你只要把订阅链接从 CFW 或机场后台复制出来，粘贴到 Clash Verge Rev 里就能无缝接着用。"
  - question: "网上有人教“把新版 mihomo 二进制改名覆盖进旧版 CFW 目录”来续命，靠谱吗？"
    answer: "不推荐折腾这种偏方。虽然把内核文件强行替换后偶尔能跑起来，但 CFW 自身的图形界面代码早就停止更新，根本识别不了 mihomo 新增的配置字段与 TUN 协议栈参数，极易出现界面白屏、规则加载报错、服务模式失效等问题，而且最核心的旧版 Electron 安全隐患一点也没解决。花同样时间直接装一个官方正版 Clash Verge Rev 省心得多。"
  - question: "旧版 Clash for Windows 里自己写的 Parsers 预处理和 Mixin 配置，迁移后还能用吗？"
    answer: "可以轻松迁移。CFW 的 Parsers（预处理）和 Mixin（全局混入）在 Clash Verge Rev 里统一升级成了“全局扩展覆写配置（Merge）”与“扩展覆写脚本（Script）”。核心的 YAML 规则语法（如 `DOMAIN-SUFFIX`、`IP-CIDR`、`PROCESS-NAME`）完全通用，只需把原来的 `prepend-rules` 和 `dns` 字段拷贝到 Clash Verge Rev 的 Merge 文件中即可生效。"
  - question: "卸载旧版 Clash for Windows 之后，为什么 Chrome 和 Edge 所有国内网站也都打不开了？"
    answer: "这是因为你在卸载或强杀 CFW 前忘了先关闭它的“System Proxy（系统代理）”，导致 Windows 注册表里的代理地址还死死指向已经关闭的 `127.0.0.1:7890`。修复只需 10 秒：打开 Windows `设置 → 网络和 Internet → 代理`，把“使用代理服务器”手动拨回关闭，所有网页立刻恢复正常。"
  - question: "换到 Clash Verge Rev 后，为什么之前在浏览器插件或 Git 里配的 7890 端口连不上了？"
    answer: "因为旧版 CFW 默认监听的混合端口是 `7890`，而 Clash Verge Rev 新版本为了避开冲突，默认把混合端口改成了 `7897`。你有两种省事的改法：要么把浏览器插件（如 SwitchyOmega）和终端里的 `7890` 改成 `7897`，要么直接在 Clash Verge Rev 的 `设置 → Clash 设置 → 端口设置` 里把混合端口改回 `7890`。"
howToSteps:
  - name: "先备份旧版 CFW 的订阅链接与自定义规则（切勿直接卸载）"
    text: "打开正在使用的 CFW，进入 `Profiles` 页面右键复制原始机场订阅 URL；若曾配置过 `Parsers` 预处理或 `Mixin` 规则，先打开对应配置并把自定义条目复制到记事本中备份。"
  - name: "在旧版 CFW 中彻底关闭系统代理与卸载 Service Mode"
    text: "切换到 CFW 的 `General` 页面，依次关闭 System Proxy、Start with Windows 与 TUN Mode；如果曾经安装过 Service Mode（绿色地球图标），务必点击右侧 `Manage → Uninstall` 卸载旧版虚拟网卡服务，再从托盘彻底退出软件。"
  - name: "检查 Windows 系统代理与 7890 端口确认无残留"
    text: "打开 Windows 系统代理设置确认“使用代理服务器”已关闭，必要时在 PowerShell 检查 7890 端口已无旧内核进程占用，避免新老软件打架。"
  - name: "从官方 GitHub 仓库下载并安装 Clash Verge Rev 或 v2rayN"
    text: "习惯 Clash 策略组与 YAML 生态的老用户首选安装 `clash-verge-rev/clash-verge-rev`；偏好列表直观、多内核切换与散装单节点的用户可选择 `2dust/v2rayN`。"
  - name: "导入机场最新 Clash Meta 订阅并迁移自定义覆写规则"
    text: "在新客户端中导入备份的订阅链接（建议优先登录机场后台复制最新的 Clash Meta / mihomo 专用订阅），测速选中可用节点，并将原 CFW 的 Parsers 规则填入新客户端的 Merge 覆写中。"
  - name: "验证国内外分流正常后彻底卸载旧版 CFW"
    text: "测试海外与国内网站、终端及常用软件均分流无误后，在 Windows 应用管理中卸载旧版 Clash for Windows 并清理残余快捷方式，防止日后误触启动。"
order: 9
---

如果你在搜索引擎里敲下“Windows 机场客户端”或者“Clash 怎么用”，前两页大概率还飘着一大堆几年前写的 **Clash for Windows（简称 CFW）** 教程。说句公道话，CFW 在过去几年里确实是一代神软，当年几乎凭一己之力定下了桌面端 Clash 图形客户端的操作习惯——左侧栏放代理、订阅、连接、日志、设置，右侧一键切系统代理和 TUN，连后来的接班软件都沿用了这套设计语言。

但先把最关键的事实拍在桌面上：**Clash for Windows 上游官方仓库早在 2023 年底就已经删库归档、永久停止维护。它绝对不再是当前推荐的主力客户端，更不应该是任何新手拿来新装的首选。**

写这篇文章的目的，不是教你去到处找来历不明的旧安装包“考古”，而是站在帮老朋友安全换车的角度：第一，讲清楚为什么继续用旧版 CFW 隐患越来越大；第二，拆解为什么网上流传的“手动换内核续命”并不划算；第三，给你一套**零额外花销、5 分钟就能把订阅和自定义规则无痛迁到 [Clash Verge Rev](/clients/clash-verge/) 或 [v2rayN](/clients/v2rayn/) 的完整实操手册**。

## 一、为什么不再建议新装或继续依赖 Clash for Windows？

劝大家放弃一款用顺手的老软件，光喊“过时了”没说服力，我们直接看四个实打实的工程与安全问题：

### 1. 官方彻底停更，搜索引擎里的“新版下载站”全是雷区

CFW 原作者在 2023 年 11 月公开宣布停止维护并清空了 GitHub 官方 Releases。从那天起，世界上就不存在所谓的“CFW 2025/2026 官方新版”。但因为这个关键词搜索量依然很高，大量黑产和流量站立刻注册了各种高仿域名，页面做得跟官网一模一样，标题写着“Clash for Windows 最新中文汉化高速版”。

这些来历不明的安装包里，轻则捆绑流氓下载器和弹窗广告，重则被安全社区多次抓包实锤植入了窃密木马——专门监控你的 Windows 剪贴板（替换转账地址）、窃取浏览器保存的账号 Cookie 和 SSH 私钥。对普通用户来说，为了图省事去下非官方来源的代理客户端，风险高得完全不成比例。

### 2. 内核停在 2023 年，彻底错过新一代抗封锁协议

CFW 停更前的最后一个版本，搭载的是同样早已停更的旧版 Clash Premium 内核。而这两年机场圈变化非常剧烈：为了对抗晚高峰限速与特征阻断，主流机场早已大规模部署了 **VLESS + XTLS-Vision + Reality**、**Hysteria2**、**TUIC v5** 等新一代协议（详细技术演进可看 [代理协议专题总览](/protocols/) 与 [客户端与协议兼容性指南](/tutorials/client-compatibility/)）。

旧版 CFW 根本不认识这些新协议。最典型的症状就是：同一个机场订阅，在朋友手机或者 Clash Verge Rev 里刷出五六十条飞快的节点，导进你的旧版 CFW 要么直接报错 `unsupported proxy type`，要么机场后端为了防你崩溃，只能把新协议全藏起来，只下发几条又挤又慢的老协议节点给你。

### 3. 旧版 Electron 框架与历史配置漏洞不再获得补丁

代理软件的权限级别非常高——它不仅接管你电脑上所有进出的网络流量，开了 TUN 模式之后更是拿着 Windows 管理员级别的后台系统服务权限。CFW 停更前所基于的旧版 Electron（本质上是一个老版本的 Chromium 浏览器内核）已经多年没有安全更新，历史上 CFW 甚至还暴露过处理恶意配置/订阅时的远程代码执行漏洞。在主力办公电脑上长期常驻一个高权限且永不打补丁的老旧 Electron 应用，相当于把家门钥匙挂在生锈的挂钩上。

### 4. 新版 Windows 更新与旧版虚拟网卡驱动水土不服

很多升级到 Windows 11 24H2 及更新版本的老用户已经体会到了：以前在旧系统上好端端的 CFW TUN 模式，系统一更新就开始莫名其妙蓝屏、休眠唤醒后断网、或者 Service Mode 反复掉线。没有上游维护者适配新系统网络栈，这些问题只会越来越多，永远等不到修复补丁。

### 额外警示：怎么一眼识破假冒 CFW 钓鱼站？如果不小心装了怎么办？

记住三条防骗铁律：第一，真开源客户端只在 GitHub Releases 发版（如 `clash-verge-rev/clash-verge-rev`、`2dust/v2rayN`），凡是独立域名带“高速下载器”“唯一中文官网”的一律关掉；第二，CFW 早在 2023 年底停更，凡宣称“2025/2026 最新适配 Hysteria2 汉化版”的 100% 是钓鱼打包；第三，若不慎运行了山寨安装包，立刻卸载并用 Windows Defender 全盘查杀，检查任务管理器启动项，并**第一时间登录机场后台重置订阅链接（Reset Token）**及修改重要账号密码。

## 二、为什么不建议折腾“手动替换 mihomo 内核给 CFW 续命”？

在一些老技术论坛或视频评论区，偶尔能看到有人分享“把新版 [mihomo（原 Clash.Meta）](/clients/clash-meta/) 二进制改名成 `clash-win64.exe`，硬塞进 CFW 的 `resources/static/files/win/x64` 目录覆盖”的续命教程。

作为实操过这套方法的人，我直接说大实话：**这纯属“能跑但极不省心”的硬凑方案，99% 的人没必要这么折腾。**

1. **前端界面听不懂新内核的话**：mihomo 迭代到现在新增了大量新字段（如 MRS 规则集、新的 TUN `mixed` 协议栈参数、新的策略组过滤语法、`unified-delay` 测速逻辑），CFW 停留在 2023 年的前端面板根本适配不了，动不动出现延迟显示异常、连接列表卡死、TUN 开关失效。
2. **Service Mode 极易翻车**：CFW 的旧版提权服务是跟当年的 Clash Premium 绑死的，硬换内核后经常出现服务启动失败或残留僵尸进程，排错成本比换新软件高十倍。
3. **壳子本身的安全漏洞一分没少**：你换掉的只是里面的二进制内核，外面那层老掉牙的 Electron 外壳依然没有安全补丁。

既然把订阅链接复制出来粘贴到 Clash Verge Rev 只需要 3 分钟，界面长得跟 CFW 还有八成相似，真的没必要把时间浪费在给停更软件打补丁上。

## 三、历史 CFW 与三大现代主力替代方案横向对比

从 CFW 撤离后，Windows 桌面端目前最靠谱的接班人有三位。直接看下面这张横向对比表，按你的使用习惯挑一个就行：

| 对比维度 | Clash for Windows（已归档停更） | [Clash Verge Rev](/clients/clash-verge/)（最推荐接班） | [v2rayN](/clients/v2rayn/)（轻量多内核全能） | FlClash（跨平台极简） |
| --- | --- | --- | --- | --- |
| 当前维护状态 | **永久停更，无官方源** | 社区高频活跃维护 | 长期极稳定活跃维护 | 活跃维护 |
| 底层代理内核 | 停更版 Clash Premium | **最新版 mihomo** | **Xray / sing-box / mihomo 自由切换** | 最新版 mihomo |
| VLESS Reality / Hysteria2 | 原生不支持 | **原生完整支持** | **原生完整支持** | **原生完整支持** |
| 技术框架与内存占用 | 旧版 Electron（常驻 150–300MB） | Rust + Tauri（常驻 40–80MB） | .NET 原生界面（极省资源） | Flutter（手机电脑统一 UI） |
| 对原有 Clash 订阅兼容 | 仅兼容老旧语法 | **无缝兼容并自动解锁新节点** | 支持导入 Clash 订阅与通用 Base64 订阅 | 无缝兼容 Clash Meta 订阅 |
| 自定义规则迁移难度 | 原 Parsers / Mixin | **极低**（Merge / Script 直接承接） | 中等（改用 v2rayN 图形路由规则） | 较低（支持覆写） |
| 默认本地混合端口 | `7890` | `7897`（可手动改回 `7890`） | `10808`（可手动修改） | `7890` |
| 最适合哪类 CFW 老用户 | **不建议继续使用** | **绝大多数 CFW 老用户首选** | 常用散装单节点、喜欢极简列表与多内核 | 想要安卓手机和 Windows 界面完全一致 |

一句话总结选型：**如果你喜欢原来 CFW 的操作逻辑、习惯按策略组点选节点、之前还写过自定义分流规则，直接换 [Clash Verge Rev](/clients/clash-verge/)，上手几乎零适应期；如果你平时手里一堆散装 `vless://` / `hy2://` 节点或者喜欢最传统的软件列表界面，选 [v2rayN](/clients/v2rayn/) 会非常趁手。** 想看更多 Windows 平台客户端对比，也可以翻一下 [Windows 机场客户端总览](/clients/windows/)。

## 四、迁移前第一步：先备份，千万别上来就点卸载！

很多人性子急，看到停更消息二话不说先把旧版 CFW 卸载了，结果卸载完一拍大腿：“哎呀，我机场官网域名换了记不住，订阅链接刚才没复制出来！”

所以在动卸载按钮之前，请花 1 分钟先把你旧版 CFW 里的家底备份出来：

1. **备份机场订阅链接**：打开旧版 CFW，点左侧 `Profiles`（配置），把鼠标移到你正在用的那张机场订阅卡片上，点击右上角或右键里的菜单查看原始 **URL**（或者直接点右侧的复制链接图标），粘贴到 Windows 记事本里存好。当然，如果你还记得机场后台账号，直接登录机场官网复制一份最新的 **Clash Meta / mihomo 订阅链接** 会更好。
2. **备份本地目录以防万一**：按下键盘 `Win + R`，输入 `%USERPROFILE%\.config\clash` 回车，打开 CFW 的配置目录。里面通常有以下几样核心文件：
   - `profiles/` 文件夹：存放着你所有拉取过的本地 YAML 配置文件和 `list.yml`（里面记录着每条订阅的原始 URL！哪怕软件打不开了，用记事本打开 `list.yml` 也能把订阅链接找回来）；
   - `config.yaml`：保存着你的基础端口与全局设置。
3. **备份你当年写过的 Parsers 和 Mixin**：
   - 进入 CFW 的 `Settings → Profiles → Parsers`，点开编辑窗口，把里面所有内容全选复制保存到记事本；
   - 如果你用过 `General → Mixin`（混入模式）改过 DNS 或 TUN 参数，同样点击旁边的编辑图标把里面的 YAML 内容复制出来留底。

## 五、迁移最关键一步：彻底卸干净旧版 CFW 的系统代理与服务模式

我帮朋友从 CFW 迁移到 Clash Verge Rev 时，遇到的 80% 的故障都不是新软件不好用，而是**旧版 CFW 没清理干净**——旧版虚拟网卡服务还在后台默默跑着、系统代理开关还死锁着 `7890` 端口、开机自启还没关掉，结果第二天一开机两个客户端同时弹出来抢端口，直接全网断连。

请严格按下面 5 个动作依次把旧版 CFW“请出门”：

1. **切回 CFW 的 `General`（常规）页面**。
2. **关掉三个核心开关**：把 **System Proxy（系统代理）**、**Start with Windows（开机自启）**、**TUN Mode（虚拟网卡模式）** 全部拨到关闭状态。
3. **卸载旧版 Service Mode（极其重要！）**：看 `General` 页面里的 **Service Mode** 这一行，如果它旁边亮着一个**绿色地球图标**，说明你以前装过 CFW 的提权后台服务。请务必点击它右侧的 **Manage**，在弹窗里点击 **Uninstall**。等提示卸载完成、地球变灰后再继续下一步。
4. **从右下角系统托盘彻底退出**：右键 Windows 任务栏右下角的猫咪图标，点击 **Quit（退出）**，不要只点窗口右上角的叉号（点叉号只是最小化到托盘，内核还在后台跑）。
5. **用 PowerShell 做一次 5 秒体检（强迫症与排错党推荐）**：打开 Windows PowerShell，顺手跑下面这两行命令，确认 Windows 系统代理已经复位、且 `7890` 端口没有僵尸进程残留：

```powershell
# 1. 检查 Windows 系统代理开关（ProxyEnable 为 0 表示已干净关闭）
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" | Select-Object ProxyEnable, ProxyServer

# 2. 检查 7890 端口是否还有旧内核进程占着（无输出代表已彻底清空）
Get-NetTCPConnection -LocalPort 7890 -ErrorAction SilentlyContinue
```

如果第一条命令返回 `ProxyEnable : 1`，手动打开 Windows `设置 → 网络和 Internet → 代理`，把“使用代理服务器”关掉即可；如果第二条命令还查到有 PID 占着 7890，打开任务管理器结束残留的 `clash-win64.exe` 进程。

## 六、5 分钟平滑迁入新客户端实操（Clash Verge Rev / v2rayN 双路线）

旧地基清干净之后，下面根据你选的接班软件，按对应路线走就行：

### 路线 A：平滑迁入 Clash Verge Rev（推荐给 90% 的 CFW 老用户）

1. **认准唯一官方源下载**：前往 GitHub 仓库 `clash-verge-rev/clash-verge-rev` 的 Releases 页面，Windows 64 位系统下载 `Clash.Verge_x.x.x_x64-setup.exe` 并完成安装。
2. **导入订阅链接**：打开 Clash Verge Rev，点左侧 **订阅（Profiles）**，把刚才备份好的机场订阅 URL（更推荐去机场后台拿最新 Clash Meta 订阅链接）粘贴到顶部输入框，点击 **导入**。如果机场订阅格式有疑问，先对照 [机场订阅导入全流程](/tutorials/subscription-import/) 核对一遍。
3. **单击激活卡片**：导入成功后，**一定要用鼠标单击下方新出现的订阅卡片**，让它出现高亮边框，才代表内核已经加载了这份订阅。
4. **测速选节点**：切到左侧 **代理（Proxies）**，确认顶部停在 **规则（Rule）** 模式，点击策略组右上角的闪电图标测速，挑一个低延迟且适合自己用途的节点。
5. **开启代理**：切到左侧 **设置（Settings） → 系统设置**，打开 **系统代理**。如果你以前在 CFW 里习惯开 TUN 模式代理命令行或游戏，先点击 **服务模式** 右侧的盾牌安装新版服务，再打开 **虚拟网卡模式（TUN）**。更多进阶配置直接看 [Clash Verge Rev 保姆级教程](/clients/clash-verge/)。

### 路线 B：迁入 v2rayN（适合喜欢列表直观、常用散装节点的用户）

1. 前往 GitHub `2dust/v2rayN` 官方 Releases 下载包含核心的 `v2rayN-windows-64-SelfContained.zip`（或标准 `With-Core` 包），解压到全英文路径目录（例如 `D:\Tools\v2rayN`）。
2. 登录机场后台复制 **通用订阅 / V2Ray 订阅（Base64）** 链接（v2rayN 也支持直接导 Clash 配置，但通用订阅最省心）。
3. 在顶部菜单点 `订阅分组 → 订阅分组设置 → 添加`，填备注和订阅 URL，保存后点击 `更新当前订阅（不通过代理）`。
4. 全选节点按 `Ctrl + R` 测试真连接延迟，选中绿色低延迟节点按回车激活，底部状态栏勾选“自动配置系统代理”与“绕过大陆”路由即可。详细操作见 [v2rayN 完整使用教程](/clients/v2rayn/)。

### 顺手检查：你手里的机场是否已经跟上现代协议？

不少老用户迁完客户端后惊喜地发现：“哇，原来我买的机场早就上了 Hysteria2 和 VLESS Reality，以前 CFW 根本看不见，换完晚高峰速度直接翻倍！”但如果你的老机场本身节点陈旧、晚高峰丢包严重或者早已无人维护，借着换客户端的机会也可以顺手去 [2026 机场排行榜](/airport-ranking/) 重新评估一下备选方案：
- 轻度挂机或备用需求，[光年梯评测](/reviews/guangnianti/)（89 元/年小包）和 [极连云评测](/reviews/jilianyun/)（96 元/年小包及不限时按量包）门槛很友好；
- 常规 100G–250G 月付主力，可以横向对比 [快狸评测](/reviews/kuaili/)、[速界评测](/reviews/sujie/) 与 [边缘节点评测](/reviews/bianyuan-jiedian/)；
- 重度开发、大流量下载与多设备并发，则可以看看 [可信云评测](/reviews/kexinyun/) 里的高流量档位。

## 七、老玩家专属：把 CFW 的 Parsers / Mixin 翻译成 Clash Verge Rev 覆写

很多 CFW 资深用户最舍不得搬家的原因，是自己当年花了好几个小时调教出来的 `Parsers` 预处理规则和 `Mixin` DNS 补丁。其实迁到 Clash Verge Rev 不仅不难，写法还比当年 CFW 清爽得多。

### 1. Parsers 自定义规则迁移对照

当年你在 CFW 的 `Parsers` 里大概写过类似下面这样带 `reg` 正则匹配和 `yaml` 嵌套的长配置：

```yaml
# 【旧版 CFW Parsers 历史写法（仅作对照，新版不再这样写）】
parsers:
  - reg: ^https://your-airport\.com/.*$
    yaml:
      prepend-rules:
        - DOMAIN-SUFFIX,openai.com,Proxy
        - DOMAIN-SUFFIX,claude.ai,Proxy
        - DOMAIN-SUFFIX,internal.corp.com,DIRECT
        - PROCESS-NAME,qbittorrent.exe,DIRECT
```

搬到 Clash Verge Rev 里，你再也不用写那层啰嗦的 `parsers:` 和 `reg:` 正则匹配了！直接打开左侧 **订阅（Profiles）** 页面底部的 **全局扩展覆写配置（Merge）**（或者右键单个订阅卡片选“编辑扩展覆写”），直接把里面的核心内容原样放进去就行：

```yaml
# 【新版 Clash Verge Rev 全局扩展覆写（Merge）写法】
prepend-rules:
  - DOMAIN-SUFFIX,openai.com,节点选择
  - DOMAIN-SUFFIX,claude.ai,节点选择
  - DOMAIN-SUFFIX,internal.corp.com,DIRECT
  - PROCESS-NAME,qbittorrent.exe,DIRECT

dns:
  enhanced-mode: fake-ip
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "+.corp.com"
```

**迁移时唯一要注意的坑**：核对一下规则末尾的策略组名字（比如上面的 `节点选择` 或 `Proxy`）。因为你换用机场最新的 Clash Meta 订阅后，策略组名称可能带上了 emoji 或者从英文变成了中文，名字差一个字都会导致保存覆写时报错 `proxy group not found`。

### 2. 如果你当年在 CFW 里用过多个机场订阅，迁过来怎么管更顺手？

不少老用户在 CFW 的 `Profiles` 页面里同时存了三四家机场（一家主力、一家按量备用、一家专门看流媒体）。迁到 Clash Verge Rev 之后，管理方式完全一致：把每一家的 Clash Meta 订阅链接逐条导入，每张卡片都会独立显示剩余流量和到期时间，右键还能分别设置不同的更新周期和单订阅覆写。

如果你习惯给不同机场打不同的补丁（比如 A 机场策略组叫 `Proxy`，B 机场策略组叫 `节点选择`），记得不要把写死策略组名的规则放进“全局扩展覆写”里，而是**右键单个订阅卡片 → 编辑扩展覆写**，给每家机场单独挂一份 Merge 补丁；把通用的 DNS、FakeIP 过滤和 `DIRECT` 直连规则才放在“全局扩展覆写”里，这样来回切换机场卡片永远不会报错。

### 3. 从 `7890` 到 `7897`：本地端口变动的影响自查表

旧版 CFW 默认把混合代理端口开在 `7890`，而 Clash Verge Rev 新版默认改成了 `7897`。如果你以前在电脑上给其他工具写死过 `127.0.0.1:7890`，换软件后一定要顺手同步更新（或者干脆在 Clash Verge Rev 的端口设置里把 `7897` 改回 `7890`）：

| 常见依赖本地端口的工具 | 原先可能写死的配置 | 迁移到 Clash Verge Rev 后的调整动作 |
| --- | --- | --- |
| Chrome / Edge 的 SwitchyOmega 插件 | 代理服务器 `127.0.0.1:7890` | 改成 `7897`，或直接停用插件改走系统代理 |
| Git 全局代理配置 | `git config --global http.proxy ...:7890` | 重新执行命令改为 `http://127.0.0.1:7897` |
| PowerShell / WSL / 终端环境变量 | `HTTP_PROXY=http://127.0.0.1:7890` | 修改 `~/.bashrc` / PowerShell Profile 中的端口号 |
| Telegram Desktop / Discord 代理设置 | SOCKS5 `127.0.0.1:7890` | 改成 `7897`，或开启 TUN 后在 App 内取消手动代理 |
| Python `pip` / `uv` / `npm` / IDE（VS Code） | 设置项里填过 `7890` | 同步更新为 `7897` 或清空改走系统代理 |

### 4. 老用户肌肉记忆速查：CFW 常用功能在新客户端里去哪找？

很多老用户刚打开新软件不习惯，其实是因为找不到以前顺手点的那几个按钮。把 CFW 里最高频的 9 个功能做成一张“老兵对照表”，照着点两回肌肉记忆就切过来了：

| 旧版 CFW 里的功能名称 | Clash Verge Rev 里的对应位置 | v2rayN 里的对应位置 | 迁移差异说明 |
| --- | --- | --- | --- |
| `General → System Proxy` | `设置 → 系统设置 → 系统代理` | 底部状态栏“系统代理”下拉选“自动配置” | 功能完全一致，退出时均自动还原 |
| `General → Service Mode` | `设置 → 系统设置 → 服务模式` | 直接以管理员身份启动软件启用 TUN | Clash Verge Rev 装完服务后无需每次点 UAC |
| `General → TUN Mode` | `设置 → 系统设置 → 虚拟网卡模式` | 底部状态栏勾选“启用 Tun” | 新版基于 mihomo/sing-box，对 Win11 兼容好得多 |
| `General → Mixin` | `订阅 → 全局扩展覆写配置（Merge）` | `设置 → 参数设置` / 自定义模板 | Merge 语法比旧版 Mixin 更清晰直观 |
| `Profiles → Parsers` | `订阅 → 全局/单订阅扩展覆写（Merge/Script）` | `设置 → 路由设置` | 支持 YAML 合并与 JS 脚本动态改写，更新不丢失 |
| `Settings → System Proxy → Bypass` | `设置 → 系统设置 → 系统代理设置 → 绕过列表` | `设置 → 参数设置 → 系统代理绕过列表` | 把公司内网域名/IP 段加进去，开系统代理也能直连 |
| `General → UWP Loopback` | `设置 → 系统设置 → UWP 工具`（或直接开 TUN） | `设置 → UWP 工具`（或直接开 TUN） | 专门解决微软商店、OneNote、Xbox 等 UWP 应用断网 |
| `Connections` 实时连接 | 左侧 `连接（Connections）` | 底部日志窗口（需开详细日志或配合面板） | Clash Verge Rev 支持按域名/进程搜索并一键断开旧连接 |
| `Logs` 运行日志 | 左侧 `日志（Logs）` | 主界面底部实时信息区 | 排错时把级别切到 `Warning` 或 `Error` 最快定位 |

顺便提一下表格里那个 **UWP Loopback（回环豁免）**：在 Windows 10/11 上，微软应用商店、Xbox、OneNote、系统天气这些 UWP 应用默认被系统沙盒禁止访问 `127.0.0.1` 本地代理。如果你以前在 CFW 里点过“UWP Loopback”放行它们，换到 Clash Verge Rev 后如果你只开系统代理不开 TUN，同样可以在设置里的 UWP 工具里一键放行；而如果你直接装了服务模式开了 TUN，由于 TUN 走的是底层虚拟网卡而非 `127.0.0.1` 回环，这些 UWP 应用天生就能正常联网，省心不少。

## 八、macOS 与 Linux 老用户的 CFW 迁移补充

当年 CFW 也发布过 macOS 和 Linux 版本，这两类老用户撤离时重点清三处：macOS 卸载 CFW 前同样先在 `Service Mode → Manage` 里卸载提权助手，并检查 `系统设置 → 网络 → 代理` 确保 HTTP/HTTPS/SOCKS 代理全部关闭，随后安装 Clash Verge Rev 对应芯片的 `.dmg`（详见 [Mac 机场客户端指南](/clients/mac/)）；Linux 用户备份 `~/.config/clash/profiles/list.yml` 并关闭桌面网络代理后，改用 Clash Verge Rev 的 `.deb`/`.rpm` 或按 [Linux 机场配置指南](/clients/linux/) 部署 systemd 托管的 mihomo。

## 九、验证无误后彻底卸载旧版 CFW & 迁移后高频排错

用新客户端打开几个海外网站（如 Google、GitHub、YouTube）和国内网站（如 B 站、淘宝、公司内网），再去新客户端的 **连接（Connections）** 页面确认国内外分流全部准确命中后，就可以安心去 Windows `设置 → 应用 → 已安装的应用` 里把旧版 Clash for Windows 彻底卸载掉了。顺手清理掉桌面和任务栏上的旧猫咪快捷方式，避免哪天肌肉记忆顺手双击又把它拉起来。

如果迁移完遇到任何卡壳，直接对照下面这张排错表定位：

| 迁移后遇到的异常现象 | 90% 的真实原因 | 对应排查与解决路径 |
| --- | --- | --- |
| 新客户端导入旧订阅链接提示失败或 403/404 | 订阅域名已更换、链接过期，或旧版 CFW 系统代理残留拦住了拉取 | 确认旧系统代理已关；登录机场拿最新防封订阅链接，详见 [订阅更新失败排查](/troubleshooting/subscription-failed/) |
| 新客户端节点全绿，但浏览器依然打不开网页 | 没点亮新客户端的“系统代理”开关，或浏览器插件还死指着 `7890` | 打开新客户端系统代理；检查并更新/关闭浏览器代理扩展 |
| 新客户端测速全部显示超时（Timeout） | Windows 系统时间不准；老节点已下线；本地开了其他 VPN/加速器冲突 | 同步系统时间；排查冲突软件，详见 [节点连接失败排查](/troubleshooting/connection-failed/) |
| 在 Clash Verge Rev 里安装服务模式失败 | 以前 CFW 的旧服务模式没卸载干净，或国内杀毒软件拦截了安装 | 检查 Windows 服务列表（`services.msc`）停用并删除旧 Clash 服务，暂时放行安全软件弹窗 |
| 换完新软件后电脑开机还是会自动弹旧版 CFW | 卸载前没关开机自启，或者绿色便携版残留了启动项 | 打开任务管理器 → 启动应用，禁用旧 Clash 项并删除旧绿色版文件夹 |
| 以前在 CFW 能开的某国内网站，迁完后变慢或打不开 | 路由模式误选了“全局（Global）”，或 FakeIP 未过滤该内网域名 | 确认模式为“规则（Rule）”，在 Merge 覆写的 `fake-ip-filter` 中加入该域名 |

## 十、总结与延伸阅读

Clash for Windows 圆满完成了它的历史使命，如今安全体面地退场，把接力棒交给了开源社区持续维护的现代客户端。花 5 分钟完成一次干净的清理和迁移，换来的是更低的内存占用、完整的 VLESS Reality / Hysteria2 新协议支持、以及不再提心吊胆的安全更新，怎么算都是一笔稳赚不赔的买卖。

- 首选接班人完整教程：[Clash Verge Rev 安装、TUN 模式与覆写实战指南](/clients/clash-verge/)
- 搞懂新版底层引擎：[Clash Meta（mihomo）内核配置与协议指南](/clients/clash-meta/)
- 偏好轻量多内核列表：[v2rayN 完整使用教程](/clients/v2rayn/)
- 查看更多桌面端选型：[Windows 机场客户端横向对比](/clients/windows/) ｜ [2026 机场排行榜](/airport-ranking/)
