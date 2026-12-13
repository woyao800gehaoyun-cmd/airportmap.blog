---
title: "Clash Verge Rev 使用教程：机场订阅导入、TUN 模式、DNS 分流与覆写规则实战指南"
seoTitle: "Clash Verge机场教程：订阅导入、TUN虚拟网卡与覆写分流实战｜机场地图"
description: "手把手教你安装与配置 Clash Verge Rev（内置 mihomo 内核），涵盖 Windows/macOS/Linux 下载避坑、机场订阅导入、系统代理与 TUN 虚拟网卡、DNS/FakeIP 调优、Merge 与 Script 覆写实战及完整排错清单。"
slug: "clients/clash-verge"
permalink: "/clients/clash-verge/"
category: "clients"
categoryLabel: "客户端教程"
pageType: "tutorial"
primaryKeyword: "Clash Verge机场"
secondaryKeywords: ["Clash Verge Rev教程", "Clash Verge订阅导入", "Clash Verge TUN模式", "Clash Verge覆写规则", "Clash机场客户端"]
directAnswer: "Clash Verge Rev 是目前 Windows、macOS 与 Linux 平台最省心的开源 Clash 图形客户端，基于 Rust + Tauri 开发并内置活跃维护的 mihomo（原 Clash.Meta）内核。认准 GitHub 官方仓库 `clash-verge-rev/clash-verge-rev` 下载安装后，在“订阅”页导入机场 Clash 订阅链接并选中激活，日常刷网页打开“系统代理”即可；需要代理终端、桌面软件或游戏时，先安装“服务模式”再开启 TUN 虚拟网卡，即可稳定实现国内外精准分流。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: true
popular: true
platform: "Windows / macOS / Linux"
tags: ["Clash Verge Rev", "mihomo", "Clash机场", "TUN模式", "覆写规则", "FakeIP"]
relatedPaths:
  - "/clients/clash-meta/"
  - "/clients/clash-for-windows/"
  - "/clients/v2rayn/"
  - "/clients/windows/"
  - "/clients/mac/"
  - "/clients/linux/"
  - "/tutorials/subscription-import/"
  - "/troubleshooting/subscription-failed/"
  - "/troubleshooting/connection-failed/"
references:
  - "Clash Verge Rev 官方仓库：https://github.com/clash-verge-rev/clash-verge-rev"
  - "Clash Verge Rev 官方文档：https://clash-verge-rev.github.io/"
  - "mihomo 官方配置文档：https://wiki.metacubex.one/config/"
faqs:
  - question: "Clash Verge 和 Clash Verge Rev 有什么区别？现在应该下载哪一个？"
    answer: "原版 Clash Verge（仓库 `zzzgydi/clash-verge`）早在 2023 年底就已经停止更新并归档；Clash Verge Rev（仓库 `clash-verge-rev/clash-verge-rev`）是社区开发者接手后持续维护的活跃分支，完整适配最新的 mihomo 内核、修复了大量跨平台服务模式与 TUN 路由问题，并重写了覆写逻辑。现在全平台一律认准 Clash Verge Rev，不要再去下载早已停更的原版 Clash Verge。"
  - question: "导入机场订阅时提示“无效配置”或下载失败怎么办？"
    answer: "第一步先核对链接格式：确认你从机场后台复制的是“Clash / Clash Meta 订阅链接”，而不是 V2Ray Base64 订阅；第二步检查电脑后台是否开着旧版 Clash、v2rayN 或游戏加速器抢占系统代理导致拉取被劫持；第三步如果机场默认订阅域名在本地运营商网络下被拦截，可以尝试勾选导入时的“使用系统代理”或切换手机热点拉取一次，若仍报错 403/404，直接找机场客服获取最新防封订阅域名。"
  - question: "为什么点开 TUN 模式开关会自动弹回关闭状态？"
    answer: "开启 TUN 需要操作系统的管理员权限来创建虚拟网卡并接管路由表。如果直接用普通用户权限启动软件，点开 TUN 会立刻被系统拒绝并弹回。正确做法是先进入“设置 → 系统设置 → 服务模式”，点击右侧盾牌图标安装后台提权服务（Windows 通过 UAC 弹窗确认，macOS 输入开机密码），等服务模式显示绿色已安装后，再回来打开 TUN 开关即可生效。"
  - question: "Clash Verge Rev 默认的本地代理端口是多少？和旧版 Clash 7890 冲突吗？"
    answer: "Clash Verge Rev 较新版本默认的混合端口（Mixed Port）是 `7897`（同时支持 HTTP 与 SOCKS5），刻意错开了老版 Clash 常用的 `7890`。你可以在“设置 → Clash 设置 → 端口设置”中查看或手动改回 `7890`。注意：如果你在终端环境变量、Git 或浏览器插件里写过 `127.0.0.1:7890`，换用 Clash Verge Rev 后记得把端口号同步改成 `7897`，否则终端会报 `Connection refused`。"
  - question: "开了 Clash Verge Rev 之后，为什么公司内网、校园网登录页或者某些国内银行打不开？"
    answer: "八成是 FakeIP 虚拟网段与内网域名冲突，或者机场规则把内网域名误判走了代理。解决方法很简单：在全局覆写配置的 `dns.fake-ip-filter` 里把公司内网后缀（比如 `+.corp.local`）、路由器域名和常见国内认证域名加入过滤列表，同时在 `prepend-rules` 里给内网网段或域名强制指定 `DIRECT`，重载配置后立刻恢复。"
  - question: "Clash Verge Rev 应该同时开启“系统代理”和“TUN 模式”吗？"
    answer: "可以同时开，也可以只开 TUN。在 Windows 和 macOS 上，很多老软件（比如某些 Electron 应用或浏览器插件）会主动读取系统代理设置，而命令行、Docker、Telegram、游戏客户端完全不认系统代理、只走网卡路由。如果你已经装好了服务模式并开启了 TUN，其实关掉系统代理也能接管绝大部分流量；但如果发现个别浏览器或工具抽风，把两者同时打开通常也不会冲突（前提是不要再叠开别的代理软件）。"
  - question: "怎么把以前在 Clash for Windows 里写的自定义分流规则迁到 Clash Verge Rev？"
    answer: "旧版 CFW 的 Parsers 预处理功能，在 Clash Verge Rev 里变成了更直观的“扩展覆写配置（Merge）”和“扩展覆写脚本（Script）”。你不需要重写规则语法，只要把以前 `prepend-rules` 里的 `DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`IP-CIDR` 条目原样复制到 Clash Verge Rev 的全局 Merge 文件中，确保最后的策略组名称和当前机场订阅里的组名一致，保存并重新加载就能永久生效，订阅更新也不会被冲掉。"
howToSteps:
  - name: "从 GitHub 官方仓库下载对应系统架构的 Clash Verge Rev"
    text: "打开 `clash-verge-rev/clash-verge-rev` 的 Releases 页面，Windows 64 位选 `x64-setup.exe`，Apple Silicon Mac 选 `aarch64.dmg`，Intel Mac 选 `x64.dmg`，Linux 桌面按发行版选 `.deb` 或 `.rpm`，切勿从搜索引擎里的“中文官网”下载。"
  - name: "在订阅页面粘贴机场 Clash 订阅链接并点击激活"
    text: "启动软件后进入左侧“订阅（Profiles）”，将机场后台复制的 Clash / Clash Meta 订阅地址粘贴到顶部输入框并点击“导入”；导入成功后务必单击该订阅卡片，确认卡片高亮并显示激活标记。"
  - name: "在代理页面确认规则模式并挑选稳定节点"
    text: "切换到左侧“代理（Proxies）”，顶部模式保持“规则（Rule）”，在主策略组点击闪电图标进行真连接延迟测试，结合日常用途手动锁定低延迟地区节点或启用机场自带的自动测速组。"
  - name: "按场景开启系统代理或安装服务模式启用 TUN"
    text: "进入左侧“设置（Settings）”，日常仅刷网页打开“系统代理”即可；需要代理命令行、桌面软件、Docker 或联机游戏时，先在“服务模式”安装后台服务，再打开“虚拟网卡模式（TUN）”。"
  - name: "配置自动更新、DNS 过滤与 Merge 覆写规则"
    text: "右键订阅卡片设置自动更新间隔（推荐 1440 分钟），在全局扩展覆写配置中添加自定义直连/代理域名与 `fake-ip-filter`，确保长期使用稳定且订阅更新不丢规则。"
  - name: "校验国内外分流与连接日志确保无泄露"
    text: "打开浏览器同时访问国内站点与海外站点，切回 Clash Verge Rev 的“连接（Connections）”页面查看实时命中规则与出站节点，确认国内走 DIRECT、海外走目标代理节点即完成部署。"
order: 7
---

如果你在电脑上折腾过代理客户端，大概率听过 Clash 的名号。原版 Clash 和 [Clash for Windows](/clients/clash-for-windows/) 停更归档之后，桌面端真正扛起大旗、让新手不用看黑框框命令行就能稳稳用上最新协议的软件，就是 **Clash Verge Rev**。

先交个底，这款软件并不是完美的“神软”，它也有自己的脾气：比如刚装好时很多人点 TUN 开关怎么点都弹回去，默认端口从大家背熟的 `7890` 改成了 `7897`，覆写规则写错一个缩进整份订阅就会报错。但只要把这几个关节打通，它的体验在 Windows、macOS 和 Linux 三个平台上几乎没有短板——底层是 Rust + Tauri，常驻后台只吃几十兆内存，比当年动辄几百兆的 Electron 老软件轻快得多；内核直接打包了社区活跃维护的 [mihomo（原 Clash.Meta）](/clients/clash-meta/)，像 VLESS Reality、Hysteria2、TUIC v5、AnyTLS 这些现在主流机场都在推的新协议，导入订阅就能直接跑。

这篇文章不讲空话，直接按“我坐在你旁边一步步教你点鼠标”的节奏，把 Clash Verge Rev 从下载验真、订阅导入、节点测速、TUN 虚拟网卡、DNS/FakeIP 调优，到 Merge/Script 覆写和排错清单全部拆开讲透。

## 一、下载与安装避坑：别在第一步就中招

装代理软件最冤的翻车，不是配置没写对，而是软件本身下错了。因为原版 Clash 生态名气太大，搜索引擎前排充斥着大量高仿“Clash 中文官网”“Clash Verge 极速下载站”，这些站点轻则塞广告弹窗，重则直接往安装包里捆绑木马，专门盯着剪贴板里的加密货币地址和浏览器 Cookie。

唯一靠谱的获取渠道，是 GitHub 官方仓库 `clash-verge-rev/clash-verge-rev` 的 Releases 页面。打开之后你会看到一长串不同后缀的文件，新手常在这里犯迷糊，直接按下面这张表对号入座就行：

| 操作系统与芯片 | 推荐下载的文件名特征 | 为什么选这个版本 | 安装时最容易踩的坑 |
| --- | --- | --- | --- |
| Windows 10/11（主流 64 位） | `Clash.Verge_x.x.x_x64-setup.exe` | 标准安装器，自动检测 WebView2 运行库，卸载干净 | 别下成 `arm64`，除非你用的是骁龙芯片 Surface |
| Windows 便携需求 | `Clash.Verge_x.x.x_x64_portable.zip` | 解压即用，配置保存在同目录 `.config` 文件夹 | 千万别解压到 `C:\Program Files\`，无写入权限会保存失败 |
| macOS（M1/M2/M3/M4） | `Clash.Verge_x.x.x_aarch64.dmg` | 原生 Apple Silicon 架构，省电且流畅 | 首次打开若提示“文件已损坏”，并非真的损坏，是缺苹果公证签名 |
| macOS（老款 Intel 芯片） | `Clash.Verge_x.x.x_x64.dmg` | 适配 Intel 处理器 | 同上，需用终端 `xattr` 清除隔离属性 |
| Ubuntu / Debian / Mint | `Clash.Verge_x.x.x_amd64.deb` | 系统包管理器原生接管，依赖完整 | 升级时直接 `sudo apt install ./文件名.deb` 覆盖即可 |
| Fedora / RHEL / CentOS | `Clash.Verge_x.x.x_x86_64.rpm` | 原生 RPM 包，省去权限折腾 | 若用 Wayland 桌面偶发黑屏，可临时切 X11 或加环境变量 |

### Windows 安装的两个小细节

运行 `x64-setup.exe` 一路下一步即可，安装路径建议保留默认或放在纯英文目录（如 `D:\Apps\ClashVerge`），避开中文和空格。如果精简版 Windows 10 提示缺少 Microsoft Edge WebView2，按提示安装官方运行时即可。首次启动遇到 Windows 防火墙询问是否放行 `verge-mihomo.exe`，至少勾选**专用网络**；若以后要给家里手机或游戏机共享代理，两个网络都勾上。

### macOS 提示“已损坏，无法打开”怎么办？

这是开源软件未购买苹果开发者公证的常见拦截。将软件拖入“应用程序”后，打开终端执行下面这行命令并输入开机密码即可放行，更多细节见 [Mac 机场客户端指南](/clients/mac/)：

```bash
sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"
```

输完回车再输入你的 Mac 开机密码（输入时屏幕不显示星号，盲打完回车就行）。关于 macOS 上其他系统代理与权限细节，也可以顺手翻一下 [Mac 机场客户端指南](/clients/mac/)。

## 二、先把界面认全：左侧栏 7 个菜单各自干嘛的？

很多朋友装好打开一看，左侧一排图标，右边一堆开关，生怕点错哪个把网搞断。其实 Clash Verge Rev 的界面布局非常克制，花两分钟把每个菜单的职责弄清楚，后面不管怎么调都不会慌：

| 左侧菜单 | 核心职责 | 新手日常使用频率 | 重点关注项 |
| --- | --- | --- | --- |
| 代理（Proxies） | 选路由模式、测节点延迟、切换当前出站节点 | 每天都会看 | 顶部“规则/全局/直连”切换、闪电测速按钮 |
| 订阅（Profiles） | 导入机场链接、更新节点、配置 Merge/Script 覆写 | 经常用 | 订阅卡片是否高亮选中、底部全局扩展覆写 |
| 连接（Connections） | 实时查看电脑里每条网络请求走了哪个规则和节点 | 排错时必看 | 顶部搜索框过滤域名、一键关闭旧连接 |
| 规则（Rules） | 查看当前生效的所有分流规则列表 | 偶尔核对 | 用来确认你写的自定义覆写规则有没有成功插到最前面 |
| 日志（Logs） | 输出 mihomo 内核的实时运行日志和报错 | 排错时必看 | 查 DNS 解析、订阅报错、握手超时原因 |
| 测试（Test） | 对常用网站（Google、YouTube、ChatGPT 等）批量测通 | 按需使用 | 直观检查节点解锁与实际访问延迟 |
| 设置（Settings） | 系统代理、服务模式、TUN 网卡、端口、内核版本与外观 | 初期配一次 | 系统设置区、Clash 设置区、Verge 设置区 |

顺便把最常用的几项核心开关默认值和推荐值列在下面，初次配置直接照着核对一遍：

| 设置项 | 所在位置 | 默认状态 | 推荐状态 | 一句话解释 |
| --- | --- | --- | --- | --- |
| 代理模式 | 代理页顶部 | 规则（Rule） | **保持规则（Rule）** | 国内直连、海外走代理；只有在排查规则误判时才临时切全局 |
| 系统代理 | 设置 → 系统设置 | 关闭 | **日常开启** | 让 Chrome、Edge、Safari 等主流浏览器自动走本地代理端口 |
| 服务模式 | 设置 → 系统设置 | 未安装 | **要用 TUN 就安装** | 后台常驻提权服务，解决普通权限开不了虚拟网卡的问题 |
| 虚拟网卡模式（TUN） | 设置 → 系统设置 | 关闭 | **按需开启** | 接管终端、Docker、Telegram、游戏客户端等不走系统代理的软件 |
| 混合端口（Mixed Port） | 设置 → Clash 设置 | `7897` | 保持默认即可 | 同一个端口同时兼容 HTTP 和 SOCKS5 协议 |
| 允许局域网连接 | 设置 → Clash 设置 | 关闭 | **外出必须关闭** | 仅在家里给手机/Switch 共享代理时临时打开 |
| 静默启动 | 设置 → Verge 设置 | 关闭 | 建议开启 | 开机自启时直接缩到右下角托盘，不弹主窗口打扰你 |

## 三、从零导入机场订阅：别再把 V2Ray 链接硬塞进来

界面认全之后，最关键的一步就是把机场给你的订阅导进去。如果你手头还没有稳定的订阅，或者想先挑一家协议新、支持 Clash Meta 原生下发的机场来练手，可以先去 [2026 机场排行榜](/airport-ranking/) 逛一圈。比如预算有限想低成本挂后台的，可以看 [光年梯评测](/reviews/guangnianti/)（89 元/年小包很适合轻度用户）或 [极连云评测](/reviews/jilianyun/)（有 96 元/年小包也有不限时按量包）；日常流量消耗在 100G–250G 左右的主力用户，[快狸评测](/reviews/kuaili/)、[速界评测](/reviews/sujie/) 和 [边缘节点评测](/reviews/bianyuan-jiedian/) 的月付档位都比较直观；如果你经常拉镜像、看 4K 或者跑大量海外接口，[可信云评测](/reviews/kexinyun/) 里的高配月付档位会更从容。

不管你用哪家机场，在后台找订阅链接时记住一条铁律：**Clash Verge Rev 认的是 Clash / Clash Meta（mihomo）格式的 YAML 订阅，不要去复制 V2Ray / Base64 通用订阅。**

### 1. 两种导入方式，推荐手动粘贴

在机场后台通常能看到两个按钮：“一键导入 Clash”和“复制 Clash 订阅链接”。

- **一键导入**：点一下浏览器会弹窗问“是否打开 Clash Verge”，点确定会自动拉取。听起来很省事，但在部分国产浏览器或系统未注册 `clash://` 协议时经常点完没反应。
- **手动粘贴（最稳）**：直接点“复制 Clash 订阅链接”（如果后台区分了“旧版 Clash 订阅”和“Clash Meta / mihomo 订阅”，**务必选 Clash Meta 那一个**，旧版链接往往会为了兼容老软件把 VLESS Reality 和 Hysteria2 节点过滤掉）。然后回到 Clash Verge Rev 左侧“订阅”页，把链接粘贴到顶部的输入框里，点击右侧的 **导入（Import）**。

如果机场订阅格式搞不清楚，或者手里只有一堆杂乱的链接，可以先对照 [机场订阅导入全流程](/tutorials/subscription-import/) 核对一遍。

### 2. 导入之后必须做的三件事

很多新手卡在“明明提示导入成功了，怎么还是上不了网”，十有八九漏了下面这三步里的某一步：

1. **单击订阅卡片激活它**：刚导入的卡片有时候并没有自动切换为当前配置，一定要用鼠标点一下那张卡片，看到左侧出现蓝色竖条或卡片高亮边框，才算真正加载进内核。
2. **设置自动更新间隔**：右键点击这张订阅卡片 → 选择 **编辑信息（Edit Info）**，把 `更新间隔（Update Interval）` 填成 `1440`（单位是分钟，即 24 小时自动更新一次）。这样机场后台换了中转入口 IP 或者新增节点，你第二天开机就自动同步了，不用老惦记着手动点刷新。
3. **检查拉取时的代理与超时选项**：如果某个机场的订阅域名在本地网络偶尔抽风，同样在“编辑信息”里可以看到 **使用系统代理更新** 和 **允许无效证书** 选项。平时先不勾，真遇到直连更新超时、但旧节点还能连的时候，勾选“使用系统代理更新”就能借旧节点把新订阅拉回来。具体排查逻辑可以看 [订阅更新失败排查指南](/troubleshooting/subscription-failed/)。

## 四、节点测速与策略组实战：为什么“自动选择”有时反而害你？

订阅激活后，切换到左侧 **代理（Proxies）** 页面。顶部有三个标签：**规则（Rule）**、**全局（Global）**、**直连（Direct）**。平时 99% 的时间都老老实实停在 **规则（Rule）** 就好。

你会看到下面排着好几个策略组，比如“节点选择”“自动选择”“故障转移”“流媒体”“AI 服务”等等。点击主策略组右侧那个**小闪电图标**，Clash Verge Rev 会对组里所有节点发一次 URL-Test 真连接测速。

这里有个必须提前说清的误区：**延迟低不等于速度一定快，也不等于适合所有场景。**

- **测速数字背后的门道**：Clash Verge Rev 默认的测速地址通常是 `http://www.gstatic.com/generate_204`，测试的是从你电脑出发、穿过代理节点拿到 Google 204 响应的总往返时间（RTT）。香港节点一般 40–90ms，新加坡/日本 70–130ms，美国 150–240ms，这些都属于非常健康的数值；如果显示 `Timeout`（超时），说明这条节点此刻连不通或者协议握手失败。
- **为什么用 AI 和海外金融账号时别用“自动选择”？** 机场自带的“自动选择（url-test）”每隔几分钟会自动测一次速，哪条快切哪条。平时刷 YouTube、查资料无所谓，但你在用 ChatGPT、Claude、PayPal、海外银行或者跨境店铺后台时，半小时内出口 IP 从香港跳到日本又跳到新加坡，风控系统立刻把你当成异常登录，轻则疯狂弹验证码，重则直接封号。

不同使用场景下，策略组怎么分配最省心，可以参考这张实战对照表：

| 日常使用场景 | 推荐策略组选择方式 | 推荐地区优先级 | 特别避坑提示 |
| --- | --- | --- | --- |
| 日常网页搜索、刷视频、查文档 | 选“自动选择”或手动选低延迟节点 | 香港 > 台湾 > 新加坡 > 日本 | 看 4K 视频优先看晚高峰带宽，别只盯毫秒数 |
| ChatGPT / Claude / Gemini 等 AI 工具 | **手动固定单一节点** | 美国 > 新加坡 > 日本 > 台湾 | 绝对避开香港节点，且不要挂在自动测速组下 |
| GitHub / Docker / npm / 编程开发 | 手动固定低丢包节点 | 日本 / 新加坡 / 香港 | 建议配合 TUN 模式或配置终端环境变量 |
| 跨境电商 / 海外银行 / PayPal | 固定地区节点，进阶建议配合纯净落地 | 目标业务所在国家 | 严禁高频切换出口 IP，最好单独建策略组 |
| Steam / Switch / 联机游戏 | 手动固定低抖动、支持 UDP 的节点 | 香港 / 日本 / 韩国 | 优先选支持 Hysteria2 或稳定专线 UDP 转发的节点 |

如果你还不太会区分专线、公网中转、原生 IP 和广播 IP 对不同场景的影响，可以顺便看看 [节点选择实战指南](/tutorials/node-selection/)。

## 五、系统代理 vs 服务模式与 TUN 虚拟网卡：到底开哪个？

很多新手开了代理后浏览器能上网，但终端 `curl` 或 Telegram 依然超时，根源在于没分清**系统代理**和 **TUN 虚拟网卡**：

- **系统代理（System Proxy）** 相当于给系统贴告示，通知 Chrome、Edge、Safari 等浏览器走 `127.0.0.1:7897`；但终端命令行、Docker、Python 脚本、Telegram、游戏客户端根本不读系统代理，会直接裸连超时。
- **TUN 虚拟网卡模式** 则在系统里建一张虚拟网卡接管默认路由表，不管软件认不认系统代理，所有 TCP/UDP 流量都会先经过 mihomo 内核按规则分流。

两者的核心差异与取舍直接看这张表：

| 对比维度 | 系统代理（System Proxy） | 虚拟网卡模式（TUN Mode） |
| --- | --- | --- |
| 接管范围 | 仅遵循系统代理设置的浏览器与部分应用 | 几乎接管全系统 TCP/UDP 流量（含终端、游戏、桌面端 App） |
| 权限要求 | 普通用户权限即可 | 必须安装**服务模式**或以管理员权限运行 |
| 协议支持 | 主要是 HTTP/HTTPS（部分支持 SOCKS5） | 完整支持 TCP + UDP（含 QUIC、DNS、游戏语音） |
| 性能与功耗 | 几乎零额外开销 | 极低，但在千兆内网大文件传输时略高于系统代理 |
| 冲突概率 | 极低，关掉即彻底恢复 | 若同时开游戏加速器、公司 VPN（WireGuard/AnyConnect）极易打架 |
| 推荐用法 | 只刷网页的轻度办公电脑 | 开发者、重度多应用用户、需要代理命令行和桌面客户端的人 |

### 手把手正确开启 TUN 模式（解决开关自动弹回）

按下面这个顺序来，一次成功：

1. 进入左侧 **设置（Settings） → 系统设置**。
2. 找到 **服务模式（Service Mode）** 这一行，点击右侧的盾牌图标（或管理按钮），选择 **安装（Install）**。
   - Windows 会弹出 UAC 管理员确认框，点“是”。
   - macOS 会弹出密码框，输入你的开机密码。
3. 等待两三秒，服务模式右侧的盾牌变成绿色（或提示已启用），软件可能会自动重启一次内核。
4. 这时候再回来把 **虚拟网卡模式（TUN Mode）** 的开关拨到开启状态，你会发现它稳稳亮起，不会再弹回去了。

### TUN 进阶参数怎么调才不抽风？

进入 **设置 → Clash 设置 → 虚拟网卡设置**，重点看四项：
- **堆栈（Stack）**：`mixed`（TCP 用 system、UDP 用 gvisor）是默认万金油；Windows 若遇软件打不开或网卡假死可改 `gvisor`（纯用户态最稳）；追求极限吞吐可试 `system`。
- **自动配置路由（Auto Route）**：必须开启，否则系统不会把流量导入虚拟网卡。
- **严格路由（Strict Route）**：建议开启以防 DNS 与真实 IP 泄露；若导致公司 VPN 或局域网 NAS 连不上再临时关闭。
- **DNS 劫持（DNS Hijack）**：保持默认 `any:53` 与 `tcp://any:53`，防止明文 53 端口被运营商污染。

**重要提醒**：启动公司 Cisco AnyConnect、WireGuard VPN 或 UU/雷神游戏加速器前，务必先关闭 Clash Verge Rev 的 TUN 模式，避免多款软件抢改路由表导致断网。

## 六、DNS 与 FakeIP 实战调优：解决内网打不开与解析变慢

Clash Verge Rev 跑得顺不顺，一半看机场节点，另一半就看 DNS 和 FakeIP 配得好不好。

先用人话解释一下 **FakeIP** 是干嘛的：当你访问 `google.com` 时，如果按传统方式（`redir-host`），本地必须先把域名发给 DNS 服务器拿到真实 IP，再交给代理节点，这中间多了一次往返，还容易因为本地 DNS 被污染导致分流误判。开启 `fake-ip` 后，mihomo 收到域名请求的一瞬间，立刻随手甩给浏览器一个保留网段的假 IP（默认 `198.18.0.1/16`），浏览器拿到假 IP 马上发数据，mihomo 再把原始域名直接送给海外代理节点去远程解析。

好处非常明显：**响应极快、彻底防 DNS 泄露、规则匹配 100% 精准。**

但 FakeIP 有个天生的小毛病：有些特别较真的软件（比如公司内网认证系统、某些老旧银行控件、校园网登录页、局域网打印机/NAS 域名、微信/QQ 的部分内置组件、部分游戏反作弊程序）看到自己解析出来一个 `198.18.x.x` 的地址，会直接懵掉或者拒绝连接。

解决这个毛病根本不需要关掉 FakeIP，只需要在覆写配置里维护一份干净的 `fake-ip-filter`（FakeIP 过滤列表），把这些挑剔的域名放回真实 IP 解析即可。下面是一份可以直接抄作业的全局 DNS 覆写片段（放进全局扩展覆写 Merge 里就能用）：

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.home.arpa"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "localhost.ptlogin2.qq.com"
    - "localhost.sec.qq.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "WORKGROUP"
    - "+.corp.yourcompany.com"
```

注意看最后几行：把 `+.msftconnecttest.com` 和 `+.msftncsi.com` 加进过滤列表后，Windows 右下角任务栏那颗小地球就不会动不动抽风显示“无 Internet 访问”了；把 `+.stun.*.*` 加进去，微信语音、Discord 语音和 P2P 联机的 NAT 类型会好很多；把你自己的公司内网后缀填在最后，办公再也不用来回开关代理。

## 七、进阶杀手锏：Merge 覆写与 JavaScript Script 覆写

用过机场订阅的人都有过这种崩溃体验：好不容易手动改完订阅 YAML 文件，加了十几条自己常用的公司内网直连和 AI 强制代理规则，结果第二天订阅一自动更新，辛辛苦苦改的东西全被机场新文件冲没了。

Clash Verge Rev 最让我离不开的功能，就是它的 **覆写机制**——它允许你把“机场给的基础配置”和“你自己的个性化补丁”彻底分离。每次订阅更新，客户端先拉取机场最新节点，再自动把你的补丁叠加上去，一劳永逸。

在左侧 **订阅（Profiles）** 页面底部，你会看到两个全局覆写入口（右键单个订阅卡片也能给某一家机场单独挂覆写）：

1. **全局扩展覆写配置（Merge，YAML 格式）**：适合 90% 的普通用户，专门用来往配置里追加/前置规则、改 DNS、改端口。
2. **全局扩展覆写脚本（Script，JavaScript 格式）**：适合进阶玩家，可以用几行 JS 代码动态改写节点名称、自动新建自定义策略组、批量绑定 `dialer-proxy` 链式落地，甚至清理机场自带的广告规则。

### 实战案例 1：用 Merge 覆写永久固定自定义分流

点击“订阅”页底部的 **全局扩展覆写配置**，右键选择 **编辑文件**，填入下面这段内容（记得把 `节点选择` 换成你自己机场策略组里的真实组名，比如 `Proxy` 或 `🚀 节点选择`）：

```yaml
prepend-rules:
  # 公司内网与本地局域网强制直连
  - DOMAIN-SUFFIX,internal.company.com,DIRECT
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  # 常用开发与 AI 站点强制走指定策略组
  - DOMAIN-SUFFIX,openai.com,节点选择
  - DOMAIN-SUFFIX,chatgpt.com,节点选择
  - DOMAIN-SUFFIX,claude.ai,节点选择
  - DOMAIN-SUFFIX,anthropic.com,节点选择
  - DOMAIN-SUFFIX,github.com,节点选择
  # 某些国内学术或网盘偶发误判时强制直连
  - DOMAIN-SUFFIX,cnki.net,DIRECT
```

为什么要用 `prepend-rules` 而不是 `rules`？
因为如果直接写 `rules`，会直接把机场原本几百条分流规则全部覆盖清空；而 `prepend-rules` 是 Clash Verge Rev 专门提供的合并语法，意思是**把这几条插在机场所有规则的最顶端**。mihomo 匹配规则是从上往下执行的，插在最顶端的规则优先级最高，命中了就直接放行，后面的机场默认规则不会干扰它。

写完按 `Ctrl + S` 保存，回到订阅页确认当前订阅重新加载无报错，再去左侧 **规则（Rules）** 页面看第一页，如果这几条赫然排在最上面，就大功告成了。

### 实战案例 2：用 Script 覆写自动新建“AI 专属固定组”并注入流媒体规则

很多机场虽然给了一堆节点，但没有单独把“AI 服务”拆成一个策略组，导致你切香港节点刷视频时，ChatGPT 跟着报错 `Access Denied`。与其每次手切，不如写一段 20 行的全局扩展覆写脚本（Script），自动把机场里所有的美国、日本、新加坡节点筛选出来，合成一个叫 `🤖 AI 专用` 的策略组，再把常见 AI 域名统统指向它：

```javascript
function main(config) {
  if (!config.proxies || !Array.isArray(config.proxies)) return config;

  // 筛选出适合 AI 服务的地区节点（自动排除香港、俄罗斯等受限地区）
  const aiNodes = config.proxies
    .map((p) => p.name)
    .filter((name) => /美国|US|日本|JP|新加坡|SG|台湾|TW/i.test(name))
    .filter((name) => !/香港|HK|倍率|过期|剩余/i.test(name));

  if (aiNodes.length > 0) {
    config["proxy-groups"] = config["proxy-groups"] || [];
    // 在策略组列表前面插入“AI 专用”手动选择组
    config["proxy-groups"].unshift({
      name: "🤖 AI 专用",
      type: "select",
      proxies: aiNodes,
    });

    const aiRules = [
      "DOMAIN-SUFFIX,openai.com,🤖 AI 专用",
      "DOMAIN-SUFFIX,chatgpt.com,🤖 AI 专用",
      "DOMAIN-SUFFIX,oaistatic.com,🤖 AI 专用",
      "DOMAIN-SUFFIX,oaiusercontent.com,🤖 AI 专用",
      "DOMAIN-SUFFIX,claude.ai,🤖 AI 专用",
      "DOMAIN-SUFFIX,anthropic.com,🤖 AI 专用",
      "DOMAIN-SUFFIX,gemini.google.com,🤖 AI 专用",
      "DOMAIN-SUFFIX,perplexity.ai,🤖 AI 专用",
    ];

    config.rules = [...aiRules, ...(config.rules || [])];
  }

  return config;
}
```

这段脚本的妙处在于**完全通用**：哪怕你今天用光年梯，明天换极连云或者快狸，只要机场节点名里带地区字样，脚本都会自动帮你把非香港的 AI 节点挑出来单独立组。之后你在主策略组里随便切香港看 4K 视频，AI 网页照样稳稳走你挑好的美国或新加坡节点，互不打架。

### 覆写报错了怎么快速定位？

新手写 YAML 最容易栽在两个地方：一是中文逗号、全角空格混进去了，二是缩进用了 Tab 键或者层级没对齐。如果保存覆写后右下角弹出红色报错提示，别慌：
1. 在左侧 **订阅** 页面，右键全局覆写卡片检查语法高亮有没有标红；
2. 切到左侧 **日志（Logs）** 页面，把日志级别调到 `Error` 或 `Warning`，mihomo 会明确告诉你第几行哪个字段解析失败（常见比如 `proxy group not found`，说明你规则里写的策略组名和机场里的名字差了一个空格或 emoji）。

## 八、终端代理、局域网共享与多设备联动

### 1. 不想开 TUN，怎么让终端命令行走 Clash Verge Rev？

很多程序员平时只开系统代理，不想让 TUN 干扰本地 Docker 网桥或公司 VPN，但又需要 `git clone`、`npm install`、`pip` 或者 `curl` 走代理。Clash Verge Rev 在 `设置 → Clash 设置` 里默认开了混合端口 `7897`（同时支持 HTTP 和 SOCKS5）。

- **Windows PowerShell 临时生效**（只对当前终端窗口有效，关掉窗口自动恢复）：

```powershell
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
```

- **macOS / Linux（bash / zsh）临时生效**：

```bash
export http_proxy="http://127.0.0.1:7897"
export https_proxy="http://127.0.0.1:7897"
export all_proxy="socks5://127.0.0.1:7897"
```

- **单独给 Git 配置代理**（长期有效，拉 GitHub 仓库飞快）：

```bash
git config --global http.https://github.com.proxy http://127.0.0.1:7897
git config --global https.https://github.com.proxy http://127.0.0.1:7897
```

注意我上面给 Git 写的写法只针对 `https://github.com` 生效，不会影响你拉公司内网 GitLab 仓库，非常干净。

### 2. 给同局域网的 Switch、PS5、手机或电视共享代理

家里如果买了 Switch、PS5、Apple TV 或者没装客户端的平板，可以直接拿开着 Clash Verge Rev 的电脑当临时代理网关：

1. 进入 `设置 → Clash 设置`，把 **允许局域网连接（Allow LAN）** 打开。
2. 顺手点一下 `Allow LAN` 旁边的网卡图标，记下你电脑当前连着家里 Wi-Fi 的局域网 IP（比如 `192.168.31.105`），以及混合端口号 `7897`。
3. 在 Switch / PS5 / 手机的 Wi-Fi 详细设置里，把代理改成“手动”，服务器填 `192.168.31.105`，端口填 `7897`，保存就能直接借电脑的机场线路下载游戏和联机。

**必须守住的安全红线**：如果你带着笔记本去了咖啡厅、酒店、机场候机楼或者大学校园网，**绝对要把“允许局域网连接”关掉！** 公共 Wi-Fi 下开着无密码的局域网代理端口，同网段里随便扫一下端口就能把你的流量当免费宽带蹭光，甚至可能通过你的节点干违规的事。如果确实在复杂网络下需要共享，务必在 Clash 配置里给 `authentication` 加上用户名和密码。

## 九、高频翻车现场排错清单（遇到问题直接照表查）

最后整理一份我帮朋友远程排错时命中率最高的 7 类故障对照表，遇到问题不用到处搜过期帖子，顺着表查一遍基本三分钟内就能定位：

| 故障现象 | 最常见根因（按概率排序） | 第一步排查与修复动作 |
| --- | --- | --- |
| 导入订阅报 403/404 或超时 | 复制成 V2Ray 链接；订阅域名被拦截；系统代理残留干扰 | 换复制 Clash Meta 链接；关掉其他代理软件重试；参考 [订阅更新失败排查](/troubleshooting/subscription-failed/) |
| 节点全部显示 `Timeout` | 系统时间偏差超过 60 秒；本地网络断网；节点协议不被旧内核支持 | 同步操作系统时间；更新 Clash Verge Rev 到最新版以升级内置 mihomo 内核 |
| 测速有绿色延迟，但浏览器打不开任何网页 | 系统代理未开且 TUN 未开；浏览器装了 SwitchyOmega 等插件把端口写死成 7890 | 检查右下角系统代理是否开启；停用浏览器代理插件或把插件端口改成 `7897` |
| 国内网站变慢、B 站/淘宝也走了国外流量 | 顶部模式误切成了“全局（Global）”；GeoIP 数据库损坏 | 切回“规则（Rule）”模式；在“连接”页搜对应域名看命中了哪条规则 |
| 点开 TUN 开关自动弹回关闭 | 没装服务模式，或杀毒软件（如 360/火绒）拦截了虚拟网卡驱动安装 | 先安装服务模式，安装时暂时放行安全软件拦截弹窗 |
| 退出 Clash Verge Rev 后所有网页断网 | 异常强杀进程导致 Windows 系统代理开关没自动复位 | 打开 Windows `设置 → 网络和 Internet → 代理`，手动关闭“使用代理服务器” |
| 开着 TUN 玩游戏或连公司 VPN 互相断网 | 多款软件同时抢占系统路由表和虚拟网卡 | 切回仅用“系统代理”，或使用公司 VPN/加速器时先临时关闭 TUN |

如果你按上面排查完依然遇到节点连不通、频繁断流或者晚高峰丢包严重，可以进一步对照 [节点连接失败排查指南](/troubleshooting/connection-failed/) 逐层定位是本地网络问题还是机场线路本身的问题。

## 十、诚实说两句优缺点，以及什么时候该换别的客户端？

Clash Verge Rev 优势很鲜明：三端体验统一、Tauri 内存克制、Merge/Script 覆写极顺手，且紧跟 mihomo 新协议。短板在于它强绑定 Clash YAML 生态，手里有散装 `vless://` / `hy2://` 单节点时不能像 [v2rayN](/clients/v2rayn/) 那样 `Ctrl+V` 直接跑，且大版本升级偶发需要重装一次服务模式。

因此主力用机场订阅看重策略组分流，首选 **Clash Verge Rev**；常备散装节点或需自由切换 Xray/sing-box/mihomo 内核，电脑里再备一个 [v2rayN](/clients/v2rayn/) 当搭档；从老软件迁入的别忘了按 [Clash for Windows 停更说明与迁移指南](/clients/clash-for-windows/) 先清干净旧服务。

## 十一、延伸阅读与相关教程

- 搞懂底层引擎与新协议：[Clash Meta（mihomo）内核配置指南](/clients/clash-meta/)
- 老用户安全撤离必看：[Clash for Windows 停更说明与无痛迁移教程](/clients/clash-for-windows/)
- 桌面端另一款多内核主力：[v2rayN 完整使用教程](/clients/v2rayn/)
- 手机端怎么搭配：[Android 机场客户端指南](/clients/android/) ｜ [iOS 机场客户端指南](/clients/ios/)
- 还没选好稳定订阅：[2026 机场排行榜与对比](/airport-ranking/) ｜ [客户端与协议兼容性指南](/tutorials/client-compatibility/)
