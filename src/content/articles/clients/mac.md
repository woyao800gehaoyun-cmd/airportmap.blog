---
title: "Mac 机场客户端推荐与配置指南：macOS 代理软件选型与 Apple Silicon 适配"
seoTitle: "Mac机场客户端推荐：macOS代理软件对比与订阅配置教程｜机场地图"
description: "梳理 macOS（Intel 与 M1/M2/M3/M4 Apple Silicon）主流机场客户端，对比 Clash Verge Rev、Stash、Surge、v2rayN macOS 与 sing-box，详解 Gatekeeper 放行、系统代理与 TUN 增强模式、终端代理及苹果生态冲突排查。"
slug: "clients/mac"
permalink: "/clients/mac/"
category: "clients"
categoryLabel: "客户端教程"
pageType: "topic"
primaryKeyword: "Mac机场"
secondaryKeywords: ["机场Mac客户端", "macOS机场", "Mac代理客户端", "Mac机场订阅", "Mac Clash客户端", "Mac V2Ray客户端"]
directAnswer: "macOS 用户配置机场订阅，免费开源首选基于 mihomo 内核的 Clash Verge Rev（原生支持 Apple Silicon、功能完整）；追求苹果原生菜单栏交互与 iPhone/iPad/Mac 间 iCloud 规则同步，首选买断制的 Stash 或重度网络调试工具 Surge；需要轻量多内核或纯命令行常驻，可选 v2rayN macOS 版或 sing-box。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: true
popular: true
platform: "macOS"
tags: ["macOS", "Mac机场", "Clash Verge Rev", "Stash", "Apple Silicon", "终端代理", "Gatekeeper"]
relatedPaths:
  - "/clients/clash-verge/"
  - "/clients/stash/"
  - "/clients/clash-meta/"
  - "/clients/v2rayn/"
  - "/clients/sing-box/"
  - "/tutorials/subscription-import/"
  - "/troubleshooting/subscription-failed/"
references:
  - "Clash Verge Rev GitHub 仓库：https://github.com/clash-verge-rev/clash-verge-rev"
  - "Stash 官方文档：https://stash.wiki/"
  - "sing-box Apple 客户端文档：https://sing-box.sagernet.org/clients/apple/"
  - "v2rayN GitHub 仓库：https://github.com/2dust/v2rayN"
faqs:
  - question: "Mac 打开从 GitHub 下载的客户端提示“已损坏，无法打开”或“Apple 无法验证”怎么办？"
    answer: "这是 macOS Gatekeeper 对未花钱购买苹果公证（Notarization）开源软件的隔离拦截，并不代表安装包真的损坏。在 macOS Sequoia（15）及更新版本里，右键直接点打开已经不再绕过拦截了。只要确认下载自官方 GitHub Releases，将软件拖进“应用程序”后，打开终端执行 `xattr -cr \"/Applications/软件名.app\"` 清除隔离属性，或在“系统设置 → 隐私与安全性”底部点“仍要打开”即可。"
  - question: "M1/M2/M3/M4 芯片的 Mac 应该下载哪个架构的安装包？"
    answer: "所有 M 系列（Apple Silicon）芯片的 Mac 一律下载标注 `aarch64` 或 `arm64` 的 dmg 包；老款 Intel 芯片 Mac 下载 `x64` 或 `x86_64` 版本。虽然装错 x64 包有时能靠 Rosetta 2 勉强启动，但不仅内存占用和耗电会明显偏高，开启 TUN 虚拟网卡或安装特权 Helper 时也更容易报错。"
  - question: "为什么 Mac 开启代理后，Safari 和 Chrome 正常，但终端里的 Homebrew、Git、pip 或 curl 还是超时？"
    answer: "macOS 的系统网络代理默认只被浏览器和部分调用 CFNetwork 的图形应用读取，zsh/bash 终端进程默认不走系统代理。解决方式有两种：一是在客户端里开启 TUN/增强模式，让虚拟网卡接管全系统流量；二是在 `~/.zshrc` 里写好 `proxy_on` / `proxy_off` 两个函数，需要拉 GitHub 或更新 Homebrew 时临时注入 `http_proxy`、`https_proxy` 和 `all_proxy`。"
  - question: "ClashX 和 ClashX Pro 在 macOS 上还能继续用吗？"
    answer: "不建议继续新装，老用户也建议尽快迁移。ClashX 与 ClashX Pro 早已停止维护，内置旧内核无法解析如今机场广泛使用的 VLESS Reality、Hysteria2 和 TUIC v5 节点，而且在较新的 macOS 大版本上偶尔会出现菜单栏异常或增强模式失效。免费替代选 Clash Verge Rev，想要更接近原生菜单栏手感的付费替代选 Stash。"
  - question: "Mac 开着代理时，隔空投送（AirDrop）、通用控制（Universal Control）或随航（Sidecar）失灵怎么办？"
    answer: "这几乎只发生在开启 TUN/增强模式且配置未正确放行局域网与 mDNS（Bonjour）流量时。先检查客户端是否开启了跳过局域网私有地址段与常见苹果本地服务域名（如 `*.local`），如果依然受影响，把 Fake-IP 排除列表补齐，或者平时非开发时段切回普通系统代理模式，苹果生态联动立刻恢复。"
  - question: "强制退出或卸载代理软件后，Safari 和 Chrome 突然全网断连怎么恢复？"
    answer: "这是系统代理配置残留导致的。打开“系统设置 → 网络 → 当前连接的 Wi-Fi 或以太网 → 详细信息 → 代理”，把网页代理（HTTP）、安全网页代理（HTTPS）和 SOCKS 代理的开关全部关掉并点好，或者在终端执行 `networksetup -setwebproxystate Wi-Fi off` 清理残留，网络马上恢复直连。"
howToSteps:
  - name: "确认 Mac 芯片架构并选定客户端"
    text: "点击左上角苹果图标 → 关于本机，确认是 Apple Silicon（M 系列，选 aarch64/arm64）还是 Intel（选 x64）。免费首选 Clash Verge Rev，苹果全家桶同步选 Stash。"
  - name: "从官方渠道下载并正确放行 Gatekeeper"
    text: "从 GitHub Releases 或官网下载原版 dmg，拖入“应用程序”文件夹；遇到未公证拦截时，用终端 `xattr -cr` 解除隔离或在隐私设置里点击“仍要打开”。"
  - name: "导入 Mac 机场订阅并拉取节点"
    text: "登录机场后台复制 Clash YAML 订阅链接（v2rayN 可用通用 Base64），粘贴导入客户端并刷新，确认节点列表与流量到期信息正常显示。"
  - name: "开启系统代理并固定规则分流模式"
    text: "勾选“设置为系统代理”，将路由模式保持在“规则（Rule）”，测速筛选延迟低且稳定的节点，验证国内网站直连与海外网站访问均正常。"
  - name: "按开发与续航需求配置终端代理或 TUN 模式"
    text: "外出办公只用浏览器时保持系统代理更省电；有终端命令行、Docker/OrbStack 或视频会议需求时，在 `~/.zshrc` 配代理函数，或授权安装 Helper 后按需开启 TUN。"
  - name: "排查苹果生态联动与备份习惯"
    text: "检查 iCloud 专用代理是否与 Safari 冲突，确认退出客户端后系统代理能自动清空，开启 12–24 小时定时自动更新订阅。"
order: 3
---

用 Mac 的人大多看重两件事：**省心**和**续航**。但实际给 macOS 配代理客户端时，不少人第一天就被各种苹果专属脾气卡住：从 GitHub 下完安装包，双击直接弹窗说“已损坏，请移到废纸篓”；好不容易翻老教程装了个 ClashX，导入新机场订阅发现节点全红；换上新客户端后浏览器终于通了，一打开终端跑 `brew update` 或 `git clone` 又卡死；开了增强模式之后，终端是通了，结果 MacBook 离电发热掉电加快，连公司 VPN 和隔空投送也跟着抽风。

这篇指南结合 macOS（包括 M1/M2/M3/M4 Apple Silicon 与 Intel 机型）的真实系统机制，把**主力客户端怎么挑、Gatekeeper 拦截怎么安全放行、系统代理和 TUN 怎么在续航与开发之间做取舍、终端与容器工具怎么优雅挂代理，以及苹果全家桶专属冲突怎么排**，一次讲清楚。

## 一、macOS 主流机场客户端横向对比

macOS 的代理生态分化非常明显：一边是免费开源、紧跟全平台内核的实用派，另一边是深度贴合 macOS 原生设计规范、支持 iCloud 多设备同步的付费精品派。选软件之前先看清它们各自的底色：

| 客户端名称 | 授权方式 | Apple Silicon 原生 | 内核与协议支持 | iCloud 多端同步 | 真实优缺点与适用人群 |
| --- | --- | --- | --- | --- | --- |
| **[Clash Verge Rev](/clients/clash-verge/)** | 免费开源 | 原生 `aarch64` | [mihomo](/clients/clash-meta/)，全现代协议（Reality/Hy2/TUIC/SS-2022） | 不支持 | 免费里最能打，覆写功能强、TUN 服务模式稳；缺点是 Tauri 界面偏向跨平台风，不如原生 App 细腻。**90% Mac 用户的免费首选** |
| **[Stash](/clients/stash/)** | 付费买断（官网 / 外区） | 原生支持 | 自研引擎，原生兼容 Clash Meta 语法 | 支持（iOS/iPadOS/macOS/tvOS） | 菜单栏与原生交互质感极佳，一份 Clash 订阅和覆写规则自动同步全套苹果设备；缺点是要花钱买断。**苹果全家桶重度用户首选** |
| **Surge for Mac** | 高价买断/年费升级 | 原生支持 | 自研顶级网络引擎 | 支持 | 集代理、抓包、MITM 调试、局域网网关（Ponte）于一体，性能极稳；但价格不菲、功能对普通人严重过剩。**适合专业开发者与极客** |
| **[v2rayN](/clients/v2rayn/)（macOS 版）** | 免费开源 | 原生 `arm64` | Xray / sing-box / mihomo 可切换 | 不支持 | 基于 Avalonia 跨平台，跟 Windows 端操作逻辑几乎一致，通吃 Base64 与散装节点；界面偏传统工具风。**习惯 v2rayN 的跨平台老用户首选** |
| **[sing-box](/clients/sing-box/)（SFM / CLI）** | 免费开源 | 原生 `arm64` | sing-box 原生 | 支持（SFM 图形版） | 内存占用极低，走系统 Network Extension 很干净；手写 JSON 配置门槛较高。**适合熟悉 JSON 与跨平台统一配置的玩家** |
| **ClashX / ClashX Pro** | 已停更 | 老版常缺原生适配 | 旧版内核，缺 Reality / Hy2 等新协议 | 不支持 | **已彻底淘汰**，老教程里频频出现，新装机千万别碰 |

怎么挑最不纠结？逻辑其实很直白：

- **不想额外花钱、希望装完五分钟就能稳稳用**：直接装 [Clash Verge Rev](/clients/clash-verge/)，基本把 95% 的 Mac 日常和开发需求全兜住了。
- **手头同时有 iPhone、iPad 甚至 Apple TV，愿意为顺眼的原生界面和免折腾同步买单**：选 [Stash](/clients/stash/)，电脑上改完一条分流规则，几秒后手机和平板自动生效。
- **平时还要拿代理工具做接口抓包、重写请求头、调试 App 流量**：直接上 Surge for Mac，把它当成代理 + Charles 的合体生产力工具来买就不觉得贵。
- **从 Windows 转过来的老 v2rayN 用户，或者手里有很多单节点分享链**：装 [v2rayN](/clients/v2rayn/) macOS 版，顺手程度拉满。

### 三款热门选择（Clash Verge Rev / Stash / Surge）的真实手感差异

纸面参数看一遍还是容易挑花眼，把这三款软件装在 MacBook 上各跑一个月，真正拉开口碑差距的其实是下面这些细节：

- **Clash Verge Rev：零成本拿到 95% 的能力**  
  它把 [mihomo](/clients/clash-meta/) 的策略组、覆写脚本（Merge/Script）、服务模式 TUN 和规则查看器全塞进了一个轻量 Tauri 外壳里。菜单栏可以一键切节点、开关系统代理和 TUN，日常用下来几乎没有硬伤。唯一的小遗憾是界面本质仍是 Web 前端渲染，在 macOS 原生动画、深色模式跟随和快捷键习惯上不如纯 Swift 写的原生 App 那么“跟手”，但考虑到它完全免费开源、更新极勤，这点外观差异对大多数人完全不是问题。
- **Stash：把 Clash 生态做成真正的苹果原生软件**  
  如果你平时在 iPhone 上用的就是 [Stash](/clients/stash/)，那 Mac 版几乎是闭眼入的组合。它直接吃机场给的 Clash YAML 订阅，不需要你像 Quantumult X 那样从头学一套新规则语法，同时原生支持 iCloud 同步配置文件、自定义覆写和策略组选择。你在 Mac 上把某个学术网站或公司域名加进直连覆写，几秒钟后手里的 iPhone 和客厅的 Apple TV 自动跟着生效，省掉了反复复制粘贴的麻烦。
- **Surge for Mac：别为了“翻墙”买它，要为了“网络工具箱”买它**  
  很多新手看到博主吹 Surge 是“苹果端天花板”就冲动下单，结果买回来只用了它的节点切换功能，纯属杀鸡用牛刀。Surge 真正值钱的地方在于底层的实时请求监控仪表盘、极其稳定的 HTTPS MITM 抓包重写、多网卡并发与 Ponte 穿透回连内网。如果你是前端/客户端工程师、经常需要抓手机或 Mac 上的加密接口包，Surge 能同时替掉代理软件和 Charles；如果只是日常看视频、查资料、用 AI，Clash Verge Rev 或 Stash 已经绰绰有余。

### 老用户避坑：从 ClashX / ClashX Pro 彻底清理与迁移

很多老 Mac 里还留着几年前装的 ClashX 或 ClashX Pro，直接把 `.app` 拖进废纸篓其实**并没有卸载干净**。尤其是 ClashX Pro 安装过的增强模式特权助手（Helper），经常会在 `系统设置 → 通用 → 登录项 → 允许在后台` 里留下一串幽灵进程。规范迁移分三步走：

1. **先关开关再退程序**：打开旧版 ClashX，关闭“设置为系统代理”“增强模式”和“开机启动”，随后从菜单栏彻底退出。
2. **清理旧特权组件与残留配置**：在终端检查 `/Library/PrivilegedHelperTools/` 与 `/Library/LaunchDaemons/` 里是否还有带 `ClashX` 字样的遗留文件，确认无用后用 `sudo rm` 清掉，再把软件本体移入废纸篓。
3. **平滑接管订阅**：原机场给 ClashX 用的订阅链接，直接复制进 Clash Verge Rev 或 Stash 即可识别；如果你当年写过自定义规则，转存成 Clash Verge Rev 的全局扩展配置（Merge）或 Stash 的覆写（Override），以后更新订阅再也不会被覆盖。

## 二、Apple Silicon 架构与 Gatekeeper 拦截的正确打开方式

很多 Mac 新手第一次装开源代理软件，还没开始导订阅就卡在安装环节。这里有两个必须注意的系统细节。

### 1. 千万别下错 CPU 架构包

点击屏幕左上角苹果图标 → “关于本机”，看一眼“芯片”或“处理器”一栏：

- 显示 **Apple M1 / M2 / M3 / M4**（含 Pro / Max / Ultra）：一律下载文件名带 **`aarch64`** 或 **`arm64`** 的 `.dmg` 安装包。
- 显示 **Intel Core i5 / i7 / i9**：下载文件名带 **`x64`** 或 **`x86_64`** 的 `.dmg` 安装包。

有些 M 系列用户随手点了 `x64` 安装包，系统通过 Rosetta 2 转译也能勉强打开界面，但跑起来不仅内存占用翻倍、掉电变快，开启 TUN 模式安装底层特权组件时还容易莫名其妙报错。下载前多看一眼文件名，能省掉后面一堆暗病。

### 2. 应对“已损坏，无法打开”与 macOS Sequoia 新规

从 GitHub Releases 下载的免费开源客户端（比如 Clash Verge Rev、v2rayN），开发者通常不会每年花钱去走苹果官方的付费公证（Notarization）流程。文件通过浏览器下载后，macOS 会自动给它打上一个 `com.apple.quarantine` 隔离标记，双击时就会弹出吓人的 **“XXX 已损坏，无法打开。你应该将它移到废纸篓”**，或者 **“Apple 无法验证 XXX 是否包含恶意软件”**。

更坑的是，在 **macOS Sequoia（macOS 15）及更新版本** 中，苹果把以前好用的“右键软件图标 → 点打开”快捷绕过也给砍掉了。千万别因此去搜索引擎找什么“Mac 免签汉化版”，那是木马重灾区。正确放行步骤只有两步：

1. 先把 `.dmg` 里的软件拖进 `/Applications`（应用程序）目录。
2. 打开“终端（Terminal）”，执行以下命令移除隔离标记（以 Clash Verge 为例，其他软件替换为对应 `.app` 名称）：

```bash
xattr -cr "/Applications/Clash Verge.app"
```

敲完回车不会有任何输出，这就代表成功了，再去“应用程序”里双击打开即可正常启动。如果不想敲命令，也可以在弹窗后打开 `系统设置 → 隐私与安全性`，往下拉到“安全性”区域，点击底部出现的 **“仍要打开”** 并输入开机密码放行。

## 三、系统代理 vs 增强模式（TUN）：MacBook 的续航与开发平衡术

在 macOS 上，很多用户纠结到底该一直开着 TUN（增强模式），还是只开系统代理。两者在 Mac 笔记本上的体感差异其实非常明显：

| 对比维度 | 仅开系统代理（System Proxy） | 开启 TUN / 增强模式（utun 虚拟网卡） |
| --- | --- | --- |
| **底层机制** | 修改 macOS 网络设置里的 HTTP/HTTPS/SOCKS 代理项 | 创建 `utun` 虚拟网卡并接管系统路由表（需 Helper 或系统扩展） |
| **生效范围** | Safari、Chrome、Edge、Firefox、Mail 及部分原生 App | 几乎全部 TCP/UDP 流量，含终端、Git、Homebrew、Docker、Discord 语音 |
| **MacBook 离电续航** | 几乎无额外耗电，风扇/机身零感知 | 所有流量过用户态协议栈，离电轻度办公略增耗电，大流量下载时感知更明显 |
| **对苹果生态与内网的影响** | 几乎零干扰，AirDrop / 隔空播放 / 公司 VPN 均和平共处 | 配置不当可能干扰 AirDrop、局域网设备发现，且极易与企业 VPN 抢路由 |
| **推荐开启时机** | 外出带电池办公、纯浏览器查资料、看视频、连公司 VPN 时 | 插电深度开发、拉大仓库、跑终端工具、需要 UDP 语音或全局调试时 |

经验上最舒服的用法是：**日常离电办公只开“系统代理 + 规则模式”；遇到终端命令行要出网，优先用下面介绍的终端快捷函数按需挂代理，实在遇到不认环境变量的工具再一键打开 TUN**。这样既保住了 MacBook 顶级的电池续航，又不会把本地网络环境搞得一团糟。

### 初次开启 TUN 时的权限弹窗说明

在 Clash Verge Rev 里首次安装服务模式并开启 TUN，或者在 Stash / sing-box 里开启增强模式时，macOS 会弹出输入开机密码（或 Touch ID）的授权框，提示正在安装特权 Helper 工具或添加系统网络扩展（System Network Extension）。这是 macOS 创建 `utun` 虚拟网卡的正常安全机制，授权一次即可。如果你在“系统设置 → 隐私与安全性”里看到“系统软件已被阻止加载”，点一下允许即可完成激活。

### 咖啡馆、酒店与多网络环境：别让代理拦住 Wi-Fi 认证页

经常背着 MacBook 出差、去咖啡馆或学校图书馆的人，十有八九遇到过这种抓狂瞬间：连上了酒店 Wi-Fi，正常应该自动弹一个网页让你输入房间号或手机号验证码，结果转了半天圈死活弹不出来，连上之后整个网还是不通的。

根源就在于你电脑开着系统代理或 TUN，把苹果系统用来探测强制门户（Captive Portal）的域名（如 `captive.apple.com`）和酒店内网网关 IP 全送进了代理隧道，而此时外网根本还没放行，代理自然连不上，认证页也就弹不出来。解决起来非常顺手：

1. **先把绕过列表配齐**：在客户端的系统代理忽略列表（Bypass）里，确保包含 `127.0.0.1`、`localhost`、`*.local`、`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16` 以及 `captive.apple.com`。
2. **认证前临时停代理**：进酒店或校园网连 Wi-Fi 时，先从菜单栏一键关闭系统代理和 TUN，等认证弹窗跳出来输完验证码、确认百度能打开后，再重新点开代理。
3. **善用规则分流降低 Apple Silicon 后台能耗**：如果你发现 MacBook 合盖待机或轻度办公时，“活动监视器 → 能耗”里代理核心能耗偏高，重点检查两处设置——一是把策略组里的自动测速间隔从默认的 60 秒或 180 秒拉长到 **300–600 秒**，减少高频唤醒能效核；二是把客户端日志级别调成 `warning` 或 `error`，关掉没事开着的 `debug` 详尽日志，既省电又省固态硬盘写入。

## 四、Mac 开发者实战：终端、Homebrew、Git 与容器工具代理

在 macOS 上写代码，最经典的尴尬就是 Chrome 打开 GitHub 秒开，切到 iTerm2 / Warp / Terminal 里敲 `brew install`、`git clone`、`npm install` 或 `pip install` 却直接超时。如果你不想为了几个命令就一直开着 TUN，最干净的做法是在 `~/.zshrc`（macOS 默认 Shell 是 zsh）里加两个开关函数。

假设你的客户端本地混合端口是 `7897`（Clash Verge Rev 默认 `7897`，Stash 常见 `7890`，v2rayN 常见 `10808`，按你软件设置里的实际端口改）：

```bash
function proxy_on() {
  export http_proxy="http://127.0.0.1:7897"
  export https_proxy="http://127.0.0.1:7897"
  export all_proxy="socks5://127.0.0.1:7897"
  export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
  echo "Terminal proxy ON -> 127.0.0.1:7897"
}

function proxy_off() {
  unset http_proxy https_proxy all_proxy no_proxy
  echo "Terminal proxy OFF"
}
```

保存后执行 `source ~/.zshrc`。平时终端完全直连，需要更新 Homebrew、拉 HuggingFace 模型或克隆海外仓库时敲一下 `proxy_on`，干完活敲一下 `proxy_off`，既不影响局域网 SSH，也不会污染其他终端标签页。

### 几个 Mac 常用开发工具的专属小脾气

- **Homebrew**：原生支持读取 `http_proxy` / `https_proxy` / `all_proxy`，执行 `proxy_on` 后直接 `brew upgrade` 即可走代理。
- **Git SSH（`git@github.com:...`）**：注意 `http_proxy` 环境变量只管 `https://` 协议的克隆，**不管 SSH 协议**！如果你习惯用 SSH 拉取 GitHub，要么开启 TUN 模式，要么在 `~/.ssh/config` 里单独给 `github.com` 加上 `ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p`（macOS 自带的 `nc` 直接支持 SOCKS5，非常方便）。
- **Docker Desktop / OrbStack**：这类容器运行时跑在轻量虚拟机里。**OrbStack** 对 macOS 网络的适配极为省心，通常能自动感知宿主机系统代理和 TUN；**Docker Desktop** 如果拉取镜像超时，可以在它的 `Settings → Resources → Proxies` 里手动填上 `http://127.0.0.1:7897`（新版 Docker Desktop 会自动转换指向宿主机回环），或者直接开宿主机 TUN 模式。
- **Node.js / Python / Go**：`npm`、`pnpm`、`pip`、`uv`、`go get` 在配置好 `proxy_on` 后基本都能直接吃环境变量；记得把 `no_proxy` 写全，否则本地跑前端开发服务器或调用 `127.0.0.1` 的本地 API 时，很容易被代理绕进去报 `502 Bad Gateway`。

### 常见开发与 AI 桌面工具在 macOS 上的代理适配速查

很多时候并不是终端不通，而是 IDE 或本地 AI 工具各读各的配置。遇到某个单独工具连不上网时，直接对照下表处理：

| Mac 常用工具 | 默认是否遵循系统代理 | 实战推荐处理方式 | 避坑提醒 |
| --- | --- | --- | --- |
| **VS Code / Cursor** | 部分遵循（插件和内置终端经常不稳） | 设置里搜 `http.proxy` 填入 `http://127.0.0.1:7897`，或直接开启 TUN 模式 | AI 代码补全插件对延迟和断流极敏感，别给 AI 策略组开频繁自动切换 |
| **Xcode（SwiftPM / CocoaPods）** | 不稳定，底层调用 `git` 和 `curl` | 终端 `proxy_on` + 给 Git 配好 HTTPS/SSH 代理，或编译拉包时临时开 TUN | 拉取 GitHub 大型依赖卡 0% 时，多半是 Git 没走代理而不是网速慢 |
| **本地大模型（Ollama / LM Studio）** | 访问模型库需出网，本地推理走 `127.0.0.1` | 下载模型时挂代理；日常调用本地 `11434` 端口务必把 `127.0.0.1` 写进 `no_proxy` | 漏写 `no_proxy` 会导致本地请求被送去机场，瞬间报 `502` 错误 |
| **Slack / Discord / Telegram** | Telegram 支持内置 SOCKS5；Discord 语音不走系统代理 | Telegram 直接填 `127.0.0.1:7897`；Discord 语音或屏幕共享直接开 TUN（需节点支持 UDP） | 仅开系统代理时 Discord 语音常卡在 RTC 连接阶段 |

### 外接雷电扩展坞与多网口切换的小细节

不少 MacBook 用户在工位插着雷电扩展坞走有线网（如 `USB 10/100/1000 LAN`），拔掉线开会时自动切回 `Wi-Fi`。macOS 的系统代理是**按网络服务（Network Service）分别保存的**，而不是全系统只有一个总开关。如果你在拔插扩展坞后偶尔遇到“明明菜单栏显示系统代理开着，但浏览器不走代理了”，原因通常是客户端只刷新了前一个活跃网口的代理配置。解决很简单：在客户端里把“系统代理”关一下再重新点开，让它重新给当前活跃网口写入配置即可；同样地，前面用 `networksetup` 清理代理残留时，如果你用的是有线网，记得把 `"Wi-Fi"` 换成 `networksetup -listallnetworkservices` 里查到的实际网口名称。

## 五、Mac 局域网共享与苹果全家桶联动实战

Mac 放在书桌或客厅连着 Wi-Fi 时，其实还是一个非常顺手的临时代理中转站：

1. 打开客户端里的 **允许局域网连接（Allow LAN）**，记下本地混合端口（如 `7897`）。
2. 打开 `系统设置 → 网络 → Wi-Fi → 详细信息`，看一眼 Mac 的本地 IP 地址（如 `192.168.1.28`）；也可以直接在终端敲 `ipconfig getifaddr en0` 一秒拿到。
3. 如果你打开了 macOS 自带防火墙（`系统设置 → 网络 → 防火墙`），确认代理软件核心在允许传入连接列表里，且没有开启“阻止所有传入连接”。
4. 在同一 Wi-Fi 下的 PS5、Switch、Quest 或另一台还没装软件的手机上，把 Wi-Fi 的 HTTP 代理改成手动，填上 Mac 的 IP 和端口即可共享节点。

### Mac 策略组与节点挑选：怎么配才不掉线、不触发 AI 风控？

不少 Mac 用户配完 Clash Verge Rev 或 Stash 后，习惯把所有策略组都丢在“自动选择（URL-Test）”里，以为这样软件永远会帮自己挑最快的节点。但在 macOS 这种经常同时开着十几个浏览器标签页、ChatGPT 桌面端、Cursor、SSH 远程开发和微信的场景下，过度频繁的自动切换反而是稳定性的大敌：

- **AI 工具与海外账号组（ChatGPT / Claude / Gemini / PayPal）**：切忌挂自动测速，手动固定在一个解锁干净、晚高峰丢包率低的地区节点（常见如新加坡、日本、美国或台湾，以实测为准），避免十分钟内出口 IP 反复横跳触发账号验证或降智。
- **代码托管与终端下载组（GitHub / npm / PyPI / Homebrew）**：更看重持续带宽而不是极端低延迟，如果发现某个超低延迟节点下大包限速，手动换一个带宽充裕的常规节点，拉大仓库速度会快很多。
- **看懂真实延迟**：客户端里一键测出来的数字只是单次握手响应，用来筛掉死节点很管用，但别迷信“35ms 一定比 85ms 好用”。真正靠谱的验收方式是挑好节点后直接跑一次 `git fetch` 或拖一下 YouTube 4K 进度条，体感不卡才是硬道理。更多选节点逻辑可看 [机场节点选择教程](/tutorials/node-selection/)。

### 选配订阅时的务实参考

Mac 客户端本身只是通道载体，真正决定日常查资料、跑终端、看视频体验的还是配套订阅是否贴合你的流量习惯。如果你还没定好服务商，可以先去 [2026 机场推荐排行榜](/airport-ranking/) 查看当前六家白名单品牌的排序与档位对比（**光年梯 → 极连云 → 快狸 → 速界 → 边缘节点 → 可信云**）：

- **日常写代码、查文档、轻中度使用（每月 50G–120G）**：可以优先对比排名靠前的 [光年梯测评](/reviews/guangnianti/)（首推 89 元/年每月 50G 小包，月付基础档 18 元/120G）和 [极连云测评](/reviews/jilianyun/)（96 元/年每月 60G，另提供 399 元 600G 用完为止不限时包，非常适合给 Mac 做长期备用）。
- **偏好按月灵活续费、先小额实测宽带兼容**：可以看 [快狸测评](/reviews/kuaili/)（15 元/50G 起步、35 元/250G 灵狸档）、[速界测评](/reviews/sujie/)（15 元/50G 起步、25 元/130G 极速版）以及简洁单档的 [边缘节点测评](/reviews/bianyuan-jiedian/)（25 元/100G）。
- **高频拉大镜像、看 4K 或全家苹果设备同用**：可以重点对比 [极连云测评](/reviews/jilianyun/) 的 60 元/500G、122 元/1T 档位，以及 [可信云测评](/reviews/kexinyun/) 从 15 元/60G 一路给到 200 元/1.2T 的纯月付阶梯。

站内档案对以上品牌未公开核验的底层线路类型、协议清单与 IP 属性均严格保留为待核验状态；购买后登录官网用户面板，按面板实际提供的 Clash 托管订阅或通用订阅链接导入 Mac 客户端即可，不盲信夸大宣传。

## 六、macOS 专属排错与六个高频避坑清单

macOS 上很多奇怪的网络毛病，跟 Windows 完全不是一回事，下面这张表汇总了 Mac 用户最常撞上的六个坑：

| Mac 专属异常现象 | 背后真实原因 | 快速验证与处理方案 |
| --- | --- | --- |
| **Safari 打不开海外站或分流不准，但 Chrome 完全正常** | 开通了 iCloud+ 并打开了 Safari 的 **iCloud 专用代理（Private Relay）**，流量被苹果中继加密封装，代理规则认不出真实域名 | 进入 `系统设置 → Apple ID → iCloud → 专用代理`，关闭后重测 Safari，通常立刻恢复正常 |
| **强退或卸载软件后，整台 Mac 所有浏览器断网** | macOS 网络接口里的 HTTP/HTTPS/SOCKS 代理开关残留在开启状态 | 进 `系统设置 → 网络 → 当前网络 → 详细信息 → 代理` 全部关闭，或终端用 `networksetup` 命令一键清空 |
| **开着 TUN 模式，AirDrop 找不到人 / 随航连不上 iPad** | 虚拟网卡路由或 Fake-IP 拦截了局域网私有地址与 `.local`（mDNS/Bonjour）广播 | 核对 TUN 已跳过私有网段，把 `*.local` 加入 `fake-ip-filter`；日常非开发时段切回系统代理 |
| **连上公司 VPN（AnyConnect / GlobalProtect）后内外网全断** | 公司 VPN 与机场客户端的 TUN 虚拟网卡互相抢占默认路由和 `/etc/resolv.conf` DNS | 办公期间关掉机场 TUN，只留本地代理端口，在单独浏览器配置中按需挂载，彻底隔离工作与个人流量 |
| **Mac 休眠合盖一晚，早上唤醒后所有网页转圈** | 休眠唤醒后长连接 Socket 失效或 `utun` 路由状态未及时重建 | 点一下客户端的“重载配置”或开关一次系统代理/TUN 即可秒恢复；部分客户端可开启唤醒自动重连 |
| **系统提示“端口已被占用”，明明没开第二个代理软件** | macOS 系统自带服务（如“隔空播放接收器”默认占用 5000/7000 端口）或后台残留旧内核进程占了端口 | 终端执行 `lsof -i :7897` 查清占用进程并关闭，或直接把客户端混合端口改成其他冷门高位端口 |

### 一条容易被忽略的小技巧：用命令行秒清代理残留

如果你经常在公司 Wi-Fi、手机热点和家里有线网之间切换，万一哪天软件崩了导致 Safari 断网，记不住图形设置藏在哪一层，直接在终端敲下面三条命令（以 Wi-Fi 为例），两秒钟就能把系统代理清得干干净净：

```bash
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
```

清完之后刷新网页，直连网络立刻恢复。

## 七、Mac 上手验收清单：配完花两分钟核对这五项

1. **看架构**：打开“活动监视器 → CPU”，确认代理软件和核心进程的“种类”列显示为 **Apple**（M 系列芯片）而非 Intel，避免白跑 Rosetta 2 转译。
2. **查路由**：确认客户端停在 `Rule`（规则模式），订阅已设置 12–24 小时自动更新，不要长期挂在全局模式烧流量。
3. **测双边与 Safari**：分别用 Safari 和 Chrome 打开国内站（如 B 站、微信网页版）与海外站（Google、GitHub），若 Safari 异常而 Chrome 正常，立刻检查是否忘了关 iCloud 专用代理。
4. **验终端**：在终端敲一次 `proxy_on` 后执行 `curl -I https://www.google.com` 验证返回 `200` 或 `301`，再敲 `proxy_off` 确认退出干净。
5. **测退出恢复**：从菜单栏彻底退出客户端，刷新国内网页，确认系统代理开关能自动复位不留残余。

## 八、相关教程与进阶导航

- 免费主力手把手配置：[Clash Verge Rev 详细使用教程](/clients/clash-verge/)
- 苹果生态无缝同步：[Stash 使用与 iCloud 规则同步教程](/clients/stash/)
- 跨平台与多内核方案：[v2rayN 使用教程](/clients/v2rayn/) ｜ [sing-box 使用教程](/clients/sing-box/)
- 订阅与连通排错：[机场订阅导入全流程](/tutorials/subscription-import/) ｜ [订阅更新失败排查](/troubleshooting/subscription-failed/) ｜ [连接失败 7 步定位法](/troubleshooting/connection-failed/)
- 其他设备客户端指南：[全平台总览](/clients/) ｜ [Windows 客户端](/clients/windows/) ｜ [Android 客户端](/clients/android/) ｜ [iOS 客户端](/clients/ios/) ｜ [Linux 客户端](/clients/linux/)
