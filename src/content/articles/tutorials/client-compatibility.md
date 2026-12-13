---
title: "机场客户端兼容性指南：全平台软件、协议与订阅格式对照表"
seoTitle: "机场客户端兼容性指南：全平台软件、协议与订阅格式对照表｜机场地图"
description: "全面梳理 Windows、macOS、Android、iOS、Linux 五大平台主流代理客户端与 Mihomo/sing-box/Xray 内核差异，详解 SS-2022/VLESS Reality/Hysteria2 协议兼容矩阵、停更黑名单与多端统一选型组合。"
slug: "tutorials-client-compatibility"
permalink: "/tutorials/client-compatibility/"
category: "tutorials"
categoryLabel: "使用教程"
pageType: "topic"
primaryKeyword: "机场客户端兼容性指南"
secondaryKeywords:
  - "机场客户端推荐"
  - "代理协议兼容性"
  - "订阅格式不兼容"
  - "Mihomo和sing-box区别"
directAnswer: "决定一条机场订阅能不能顺利导入、节点能不能正常握手的，从来不是软件界面好不好看，而是它底层的代理内核。2026 年跨平台兼容性最稳妥的路线是：桌面端优先选基于 Mihomo 内核的 Clash Verge Rev / FlClash / Mihomo Party 或支持多内核的 V2RayN，移动端优先选 FlClash / v2rayNG（Android）与 Shadowrocket / Stash（iOS），彻底卸载已归档的原版 Clash 与老旧 SSR 软件。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: false
popular: true
tags:
  - "客户端兼容性"
  - "代理协议"
  - "订阅格式"
  - "Mihomo"
  - "sing-box"
relatedPaths:
  - "/clients/"
  - "/clients/windows/"
  - "/clients/mac/"
  - "/clients/android/"
  - "/clients/ios/"
  - "/clients/linux/"
  - "/protocols/"
  - "/tutorials/subscription-import/"
  - "/airport-ranking/"
references:
  - "Mihomo (Clash.Meta) 与 sing-box 官方支持协议清单"
  - "Xray-core / V2RayN / v2rayNG 官方发布说明"
  - "机场地图全平台客户端中心与协议知识库"
faqs:
  - question: "为什么同一条订阅链接，在手机小火箭上能正常用，导入电脑 Clash 却报错或节点全空？"
    answer: "最常见的原因有两个：一是电脑上装的是早已停更的原版 Clash for Windows（它不认识 VLESS Reality、Hysteria2、SS-2022 或 AnyTLS 等现代协议）；二是那条链接末尾带着强制参数（比如只返回 Base64 纯节点列表），塞进只认 Clash YAML 的配置栏自然报错。把电脑端换成基于 Mihomo 内核的 Clash Verge Rev 或 FlClash，并复制通用自适应/Clash 专用链接，基本立刻解决。"
  - question: "Mihomo（Clash.Meta）内核和 sing-box 内核哪个兼容性更好？"
    answer: "两者都是 2026 年最活跃的现代代理内核，对 SS/SS-2022、VMess、Trojan、VLESS Reality、Hysteria2、TUIC 的协议覆盖都很完整。真正的区别在于生态习惯：Mihomo 原生兼容机场普及率最高的 Clash YAML 订阅，拿来就能用；sing-box 采用 JSON 结构化配置，内存占用更低、全平台代码统一性极强，适合机场原生提供 sing-box 订阅或使用 Hiddify/Karing 等聚合客户端的用户。"
  - question: "如果一家机场还在下发 SSR（ShadowsocksR）节点，新客户端不支持怎么办？"
    answer: "SSR 上游项目早就彻底停止维护，现代主流内核（尤其是 sing-box）已经逐步移除或弱化对 SSR 的支持。如果机场同时提供 SS、Trojan 或 VLESS 节点，直接切过去用现代协议即可；如果某家服务商全站只剩 SSR，说明其基础设施多年未更新，从安全性与抗阻断能力考虑都建议尽快更换服务商。"
  - question: "iPhone / iPad 上的 Shadowrocket、Stash 和 Quantumult X 怎么选不踩坑？"
    answer: "Shadowrocket（小火箭）对通用 Base64 订阅和新协议（如 VLESS Reality、Hysteria2）跟进极快、价格亲民、新手上手最简单；Stash 原生兼容 Clash YAML 配置与 Mihomo 语法，最适合电脑端用 Clash Verge 的用户实现全端规则同步；Quantumult X 擅长重写脚本和去广告，但配置门槛高、对部分最新传输协议的跟进速度与原生订阅格式要求更挑剔，新手慎选。"
  - question: "电脑里同时装了 V2RayN 和 Clash Verge Rev，会互相打架吗？"
    answer: "装在硬盘里不冲突，但绝不能同时打开两者的“系统代理”或“TUN 模式”。它们都会去改操作系统的代理注册表，甚至争抢 7890、7897、10808 等本地监听端口，导致浏览器频繁报错无法连接代理服务器。同一时间只留一个客户端运行并接管代理，另一个彻底退出即可。"
  - question: "为什么我在 MacBook（M1/M2/M3/M4 芯片）上装的代理软件特别耗电、风扇偶尔狂转？"
    answer: "九成是下载安装包时手滑选了 Intel 架构（x86_64 / amd64），导致系统一直靠 Rosetta 2 转译运行代理内核，转发高带宽流量时 CPU 占用翻倍。卸载后去官方 GitHub Release 重新下载文件名带 arm64 或 aarch64 的 Apple Silicon 原生版本，耗电和发热会立刻降下来。"
howToSteps:
  - name: "确认当前机场下发的协议类型与订阅格式"
    text: "登录机场面板查看其提供的订阅按钮类型（通用自适应、Clash/Meta、sing-box 或 Base64），避免盲目装错生态软件。"
  - name: "卸载所有已归档停更的旧版客户端"
    text: "先备份旧配置中的自定义规则，再关闭旧版 Clash for Windows、ClashX 或老旧 SSR 的系统代理与开机自启并彻底卸载。"
  - name: "按平台下载对应芯片架构的现代客户端"
    text: "认准官方 GitHub Releases 或正规 App Store，桌面端核对 x64 与 arm64/aarch64 架构，优先选用 Mihomo、Xray-core 或 sing-box 生态软件。"
  - name: "匹配对应格式的订阅链接并验证内核握手"
    text: "导入订阅后用 URL Test 测试不同协议节点（如 Trojan、VLESS Reality、Hysteria2），确认在当前宽带或内网环境下均可正常握手。"
  - name: "建立多设备统一的规则与更新习惯"
    text: "尽量在电脑与手机上统一同一配置生态（如 Clash Verge + FlClash + Stash），减少重复维护分流规则的成本。"
order: 56
---

配置机场时，有一类报错最让人窝火：同一条订阅链接，朋友手机上点一下就能看 4K，你导进自己电脑却满屏红字 `Parse Error`；或者节点列表刷出来 40 个，结果前 20 个全绿能连，后 20 个死活连不上。

大多数人第一反应是跑去工单骂机场节点坏了，折腾半天才发现，机场一点毛病都没有，真正出问题的是**客户端底层内核太老，或者你把 A 格式的订阅硬塞进了只认 B 格式的软件**。

代理软件其实和浏览器一样，都是“**前端壳子 + 底层引擎**”的组合。Chrome、Edge、Brave 长得不一样，但底层都跑着 Chromium 引擎；代理客户端也一样——Clash Verge Rev、FlClash、Mihomo Party 界面风格各异，但底下干活的全是 **Mihomo 内核**。只要你把底层内核的兼容性搞明白，面对几十款五花八门的软件再也不会犯迷糊。

## 一、2026 四大主流代理内核全景对比

目前代理世界几乎已经收敛到四大内核阵营。挑软件之前，先看懂它们各自的长板和边界：

| 底层内核 | 配置文件格式 | 现代协议覆盖度 | 内存与性能表现 | 机场生态普及度 | 典型代表软件 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mihomo（原 Clash.Meta）** | YAML | 极全（SS-2022、VMess、Trojan、VLESS Reality、Hysteria2、TUIC、AnyTLS 等） | 中等偏低，支持 MRS 二进制规则集大幅降内存 | **最高**（几乎所有主流机场原生适配） | Clash Verge Rev、FlClash、Mihomo Party、Clash Nyanpasu |
| **sing-box** | JSON | 极全，对最新传输协议与 QUIC 族跟进极快 | **极低**，单二进制跨平台统一性极强 | 迅速上升，越来越多面板新增 sing-box 专用订阅 | sing-box 官方版、Hiddify、Karing、NekoBox |
| **Xray-core** | JSON（通常由客户端从 Base64 生成） | 对 VLESS Reality / XHTTP / VMess / Trojan 原生定义者，极稳 | 轻量高效，配合独立核心可组合 Hysteria2 | 极高（所有 Base64 通用订阅通吃） | V2RayN（可切换多内核）、v2rayNG |
| **独立商业自研内核** | 各自专属或兼容 Clash/Base64 | Shadowrocket 与 Stash 极全；QX 视版本而定 | 针对 iOS/macOS 50MB 内存红线深度优化 | iOS 生态绝对主力 | Shadowrocket（小火箭）、Stash、Surge、Quantumult X |

一句话选内核：**想买来直接享受完整分流规则、少折腾，闭眼选 Mihomo 生态；用安卓轻量直连或 Windows 习惯老派极简界面，选 Xray-core / V2RayN；喜欢极客统一配置或低内存设备（如老路由、旧手机），看 sing-box；苹果手机直接上 Shadowrocket 或 Stash。**

## 一（续）、六大主流代理协议在 2026 年的真实兼容定位

既然客户端兼容性的本质是“内核认不认这些协议”，那你至少得对节点列表里常见的六种协议有个清晰直觉，知道遇到谁该升级内核、遇到谁该避开：

| 代理协议 | 传输层特征 | 2026 年内核兼容现状 | 最擅长的真实场景 | 常见兼容或网络坑点 |
| :--- | :--- | :--- | :--- | :--- |
| **[Shadowsocks / SS-2022](/protocols/ss/)** | TCP / UDP | 经典 SS 全生态通吃；**SS-2022 需较新版 Mihomo / sing-box / Xray / 小火箭** | 中转与专线机场的黄金搭档，加密开销极小、手机最省电 | 老旧客户端或老版 CFW 遇到 `2022-blake3-*` 加密算法直接报错 |
| **[VMess（V2Ray）](/protocols/v2ray/)** | TCP / WS / gRPC | 几乎所有现代客户端原生支持 | 传统中转与老牌面板常见主力协议 | 对**本机系统时间精度**极其敏感，电脑时间误差超 90 秒必然握手失败 |
| **[Trojan](/protocols/trojan/)** | 标准 TCP + TLS（常走 443） | 全平台主流客户端 100% 成熟兼容 | **校园网、公司内网、机场中转与直连的万金油** | 极少出现客户端不兼容，是排查内网拦截时的首选保底协议 |
| **[VLESS Reality / XHTTP](/protocols/vless/)** | TCP + Reality 伪装 / 新传输层 | 需**新版 Xray-core、Mihomo、sing-box 或新版小火箭/Stash** | 直连线路抗干扰王者，无需自签证书且防主动探测极强 | 超过半年没更新的旧客户端经常不认最新 Reality 或 XHTTP 参数 |
| **Hysteria2 / TUIC** | 基于 QUIC 的 **UDP** | 需新版 Mihomo、sing-box、Hiddify 或新版小火箭/Stash | 晚高峰丢包严重的弱网环境“暴力抢带宽”神器 | **极易被公司防火墙、校园网或部分宽带 UDP QoS 掐死**，受限内网慎用 |
| **[SSR（ShadowsocksR）](/protocols/ssr/)** | 老旧混淆协议 | **sing-box 等现代内核已淘汰或弱化** | 仅剩极少数历史遗留机场使用 | 上游早已停更，遇到仅剩 SSR 的机场建议直接迁移，别为了它装老古董软件 |

## 二、五大平台主流客户端 × 协议 × 订阅格式完整兼容矩阵

下面这张表汇总了 2026 年仍在积极维护的十款代表客户端，以及它们对主流协议和订阅格式的真实兼容度：

| 客户端名称 | 适用平台 | 底层内核 | 首选订阅格式 | SS / SS-2022 | VMess / Trojan | VLESS Reality | Hysteria2 / TUIC |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Clash Verge Rev** | Windows / macOS / Linux | Mihomo | Clash YAML / 通用 | 完整支持 | 完整支持 | 完整支持 | 完整支持 |
| **FlClash** | Windows / macOS / Linux / Android | Mihomo | Clash YAML / 通用 | 完整支持 | 完整支持 | 完整支持 | 完整支持 |
| **Mihomo Party** | Windows / macOS / Linux | Mihomo | Clash YAML / 通用 | 完整支持 | 完整支持 | 完整支持 | 完整支持 |
| **Clash Nyanpasu** | Windows / macOS / Linux | Mihomo（可切换） | Clash YAML / 通用 | 完整支持 | 完整支持 | 完整支持 | 完整支持 |
| **V2RayN** | Windows / macOS / Linux | Xray / sing-box / Mihomo | 通用 Base64 / Clash | 完整支持 | 完整支持 | 完整支持 | 支持（需配新版内核） |
| **v2rayNG** | Android | Xray-core / Hysteria | 通用 Base64 | 完整支持 | 完整支持 | 完整支持 | 支持（需保持新版） |
| **Shadowrocket** | iOS / iPadOS / Apple Silicon Mac | 自研多协议内核 | 通用 Base64 / 专用 | 完整支持 | 完整支持 | 完整支持 | 完整支持 |
| **Stash** | iOS / iPadOS / macOS | Clash / Mihomo 兼容 | Clash YAML / 通用 | 完整支持 | 完整支持 | 完整支持 | 完整支持 |
| **Quantumult X** | iOS / iPadOS | 自研内核 | QX 专用 / 通用 | 基础 SS（SS-2022 视版本） | 完整支持 | 部分/视版本 | 有限/视版本 |
| **Hiddify / Karing** | 全平台（含 iOS/Android/桌面） | sing-box | sing-box JSON / 通用 / Clash | 完整支持 | 完整支持 | 完整支持 | 完整支持 |

各系统具体的下载路径、权限授权与分应用设置，可以直接按设备进 [Windows 专区](/clients/windows/)、[macOS 专区](/clients/mac/)、[Android 专区](/clients/android/)、[iOS 专区](/clients/ios/) 和 [Linux 专区](/clients/linux/) 对照操作。

## 三、必须立刻卸载的“历史停更黑名单”

帮人远程排障时，遇到最让人哭笑不得的场景，就是对方电脑里还供着三年前从网盘拷来的老软件。下面这几款软件已经彻底停止维护，继续留着不仅各种不兼容，还存在未修复的安全漏洞：

| 已停更 / 淘汰软件 | 停更与现状 | 导入 2026 新订阅时的典型死法 | 推荐无缝平替 |
| :--- | :--- | :--- | :--- |
| **原版 Clash for Windows (CFW)** | 2023 年底删库归档，彻底停更 | 遇到 VLESS Reality、Hysteria2、SS-2022 直接报解析错误或节点全空 | Clash Verge Rev / FlClash / Mihomo Party |
| **原版 ClashX（非 Meta 版）** | 早已归档停更，不适配新版 macOS 权限 | 无法识别新协议字段，TUN 提权在新版 macOS 上频繁失效 | Clash Verge Rev / Mihomo Party / Stash |
| **原版 Clash for Android (CFA)** | 上游已停更 | 缺失新协议解析能力，新安卓系统后台保活差 | FlClash / Clash Meta for Android |
| **老旧 ShadowsocksR (SSR) 客户端** | 上游多年无人维护 | 只能连早已过时的 SSR 协议，详见 [SSR 协议现状](/protocols/ssr/) | 直接换装现代客户端并停用 SSR 节点 |
| **数年未更新的旧版 V2RayN / v2rayNG** | 旧版内置老 Xray-core | 遇到新版 Reality、XHTTP 或 SS-2022 握手直接超时 | 升级到官方最新 Release 并更新内核 |

**迁移小提示**：从旧版 CFW 换到 Clash Verge Rev 或 FlClash，你手里的机场 Clash 订阅链接**完全不需要修改**，直接复制粘贴过去就能用。唯一要记得的是：卸载旧版前，如果你在里面写过自定义覆写规则或个人直连域名，先导出文本备个份；同时务必先把旧版的“系统代理”和“开机自启”关掉再卸载，免得残留系统代理注册表导致断网。

## 四、四类最折磨人的“不兼容”现场与一分钟解法

就算装对了现代客户端，日常还是会撞上几种让人摸不着头脑的局部兼容故障。下面把最常见的四种拆开讲清：

### 1. 协议与加密算法细分参数代差
有时候你明明看到软件写着“支持 SS”或“支持 VLESS”，但节点就是连不上，往往卡在**细分参数版本**上：
- **SS-2022（如 `2022-blake3-aes-128-gcm` / `2022-blake3-chacha20-poly1305`）**：这是传统 [Shadowsocks (SS)](/protocols/ss/) 的现代抗重放升级版，老旧 SS 客户端和太久没更新的内核完全不认。只要把内核升到较新的 Mihomo、sing-box 或新版 Shadowrocket 立刻通畅。
- **VLESS + Reality / XHTTP**：[VLESS 协议](/protocols/vless/) 迭代非常快，如果你手里的 V2RayN 或 v2rayNG 已经半年多没点过更新，遇到机场新上的传输层参数就会握手失败。养成每 2–3 个月检查一次客户端和内核更新的习惯非常有用。

### 2. 订阅格式错配：把 YAML 塞进 Base64 框
虽然今天大多数机场面板支持 UA 自适应，但如果你从面板复制了末尾带有强制参数的链接（比如 `?flag=clash` 或 `?flag=sing-box`），跨生态导入就会直接翻车：
- 把 `?flag=clash` 导入 v2rayNG → 客户端期望解 Base64，结果收到几千行 YAML → 提示“导入失败”或“0 个节点”。
- 把纯 Base64 链接强行塞进 Clash Verge 的订阅栏 → 直接红字报 YAML 语法错误。
- **一分钟解法**：永远优先复制面板里的**通用自适应订阅链接**；如果面板按软件分开给了按钮，Clash 系点 Clash/Meta，V2Ray 系点通用/V2Ray，sing-box 系点 sing-box，别混着粘。详细操作步骤见 [机场订阅导入教程](/tutorials/subscription-import/)。

### 3. UDP 协议族被网络环境“一刀切”
这是一个特别容易误判成“客户端不兼容”的假故障。你在家里用 Hysteria2 或 TUIC 节点飞快，结果带着同一台电脑到了公司或大学宿舍，这些节点突然全红超时，而同订阅里的 Trojan 节点却好好的。
- **真相**：不是客户端不兼容，而是 Hysteria2 / TUIC 底层跑的是 **UDP**，很多公司防火墙、校园网甚至部分地区的移动宽带会对高流量 UDP 做极端限速（QoS）或直接丢包。
- **一分钟解法**：在这种受限网络环境下，别跟 UDP 节点死磕，直接去节点列表里切回走 **TCP 443 端口** 的 [Trojan](/protocols/trojan/) 或 [VLESS Reality](/protocols/vless/) 节点，立刻满血复活。

### 4. 平台硬件与操作系统级暗坑
- **macOS Apple Silicon 下错安装包**：M1–M4 芯片的 MacBook 必须下载文件名含 `arm64` 或 `aarch64` 的原生版。下成 Intel 的 `x64` 版虽然能靠转译勉强打开，但高负载下 CPU 发热、掉电极快。
- **iOS 严格的 50MB 内存红线**：苹果系统对 VPN 网络扩展（NEVPNManager）的内存卡得极死。如果你在 Stash 或 Shadowrocket 里塞进一份包含十几万条纯文本规则的巨型配置文件，打开几分钟就会触发系统强杀闪退（表现为右上角 VPN 图标突然消失断网）。解决办法是选用精简规则集，或启用 Mihomo 的 **MRS 二进制规则集** 大幅压低内存。
- **Windows 精简版/老系统缺组件**：部分精简版 Windows 缺少 `WebView2 Runtime`（导致 Clash Verge Rev 界面白屏）或缺少 Wintun 驱动权限（导致 TUN 开不起来）。去微软官网补装一个官方 WebView2 运行时，并安装服务模式（Service Mode）即可解决。

## 五、三套实战最省心的多设备统一生态组合

如果你同时用着电脑、手机和平板，最忌讳电脑一套规则、安卓一套规则、iPhone 又一套规则——某个网站需要加直连，你得在三台设备上分别折腾三次。直接照下面三套成熟组合里挑一套最顺眼的抄作业就行：

| 组合路线 | Windows / macOS / Linux | Android | iOS / iPadOS | 核心优势与适合人群 |
| :--- | :--- | :--- | :--- | :--- |
| **路线 A：Clash / Mihomo 全家桶（最省心推荐）** | Clash Verge Rev 或 FlClash | FlClash 或 Clash Meta for Android | Stash | **全端通用同一份 Clash YAML 订阅与规则结构**，适合绝大多数主力用户 |
| **路线 B：轻量极速通用组合（上手最快）** | V2RayN（可自由切 Xray/sing-box 内核） | v2rayNG | Shadowrocket（小火箭） | 资源占用极低、启动极快、老设备友好，适合不想折腾复杂 YAML 的实用派 |
| **路线 C：sing-box 统一极客组合** | sing-box / Hiddify / Karing | Hiddify / Karing / NekoBox | sing-box / Karing | 跨平台内核完全一致、内存控制极佳，详见 [sing-box 协议指南](/protocols/sing-box/) |

### 延伸设备：电视盒子、游戏主机（Switch / PS5 / Xbox）和软路由怎么兼容？
除了手机和电脑，很多人还想在客厅大屏看 YouTube 4K，或者给主机下载海外游戏更新包。这几类设备不能照搬手机的装法：
- **Android TV / 电视盒子 / Apple TV**：安卓电视直接用 U 盘侧载 **FlClash** 或 **v2rayNG**（注意选适配遥控器焦点的版本）；Apple TV（tvOS 17 及以上）可以直接在海外区 App Store 安装 **Stash** 或 **Shadowrocket**，扫码同步手机订阅即可大屏看 4K。
- **Switch / PS5 / Xbox 等封闭游戏主机**：主机系统不允许安装任何第三方代理软件。最简单的做法是打开同一局域网下电脑端 Clash Verge Rev 的 **“允许局域网连接（Allow LAN）”**，在主机 Wi-Fi 设置里把代理服务器填成电脑的局域网 IP 和端口（如 `192.168.1.100:7897`）；如果想全家设备零配置直享代理，则可以考虑在家里加一台跑 OpenWrt 的旁路由，安装基于 Mihomo 内核的 **OpenClash / Nikki** 或基于 sing-box 的 **HomeProxy**。

### 内核升级与版本更新的“黄金节奏”
客户端既不能两年不更新（会被新协议甩在后面），也没必要天天追着测试版（Alpha / Pre-release）尝鲜。最稳妥的维护节奏是：
1. **每 2–3 个月检查一次稳定版（Stable Release）更新**，确保 Mihomo / Xray-core / sing-box 内核跟上机场的新协议迭代。
2. **大版本升级前先备份自定义覆写规则**：遇到界面报错或 TUN 异常时，能随时退回上一个稳定版，不耽误当天工作。
3. **在软件内确认当前内核版本**：Clash Verge Rev 可在“设置 → Clash 内核”里切换稳定版 Mihomo；V2RayN 可在“检查更新”里分别单独更新 Xray-core 和 sing-box 内核，不用重装整个软件。

对照机场地图 [2026机场排行榜](/airport-ranking/) 中已完成套餐核验的六家授权品牌——[光年梯](/reviews/guangnianti/)、[极连云](/reviews/jilianyun/)、[快狸](/reviews/kuaili/)、[速界](/reviews/sujie/)、[边缘节点](/reviews/bianyuan-jiedian/) 和 [可信云](/reviews/kexinyun/)（注：六家品牌的底层具体协议清单与面板细节均标注待核验，请以各家官网实时面板为准）——只要你从上面三套现代生态里任选一套装好，遇到绝大多数主流机场下发的通用订阅或 Clash 订阅都能无缝兼容，彻底告别因为客户端太老而连不上的冤枉事。

## 六、下载、升级与防踩坑安全守则

最后强调四条关乎本机安全的铁律——代理客户端接管了你设备进出的全部网络流量，下载渠道的安全性比任何功能都重要：

1. **只从开源项目官方 GitHub Releases 或正规应用商店下载**：在中文搜索引擎搜“Clash Verge 下载”“v2rayNG 官网”，前排经常混着高仿钓鱼站，安装包里被偷偷塞了挖矿木马或剪贴板劫持程序（专偷加密货币地址）。认准 GitHub 官方仓库和 iOS App Store 正版，绝不点网盘野鸡整合包。
2. **iOS 端用正规海外区 Apple ID 购买**：Shadowrocket、Stash 等付费软件请用自己注册或可信的海外区 Apple ID 在 App Store 正版购买，切勿在手机的“系统设置 → iCloud”里登录陌生人提供的共享账号（一旦对方锁机直接变砖），共享账号若实在要用也绝不能登 iCloud，只能登 App Store 商店且下完立刻退出。
3. **迁移新软件前清理旧软件端口与开机自启**：同时开着两款代理软件会争抢 `7890` / `7897` / `10808` 本地端口并反复覆盖系统代理设置，造成间歇性断网。换新软件时先在旧软件里关掉“系统代理”和“开机自启”，确认新软件稳了再彻底卸载旧版。
4. **确认软件最新且格式匹配，但依然拉取失败？**：那就不是兼容性问题了，多半是本地宽带阻断了订阅域名、系统时间不准或者套餐到期，直接转战 [机场订阅失效排查](/troubleshooting/subscription-failed/) 与 [机场连接失败排查](/troubleshooting/connection-failed/) 逐项定位即可。

## 七、浏览器与应用层兼容细节：为什么 Chrome 能上、某些软件却不行？

很多时候代理客户端本身和内核都完全兼容、节点也绿得发光，但你会碰到几个特别具体的“局部软件不听话”现场，提前知道原因就能 10 秒化解：

1. **Discord、Slack、Telegram、VS Code / Cursor 等桌面软件连不上**：这类基于 Electron 或独立网络库的桌面应用，有的不遵循 Windows/macOS 系统代理，有的需要单独在软件设置里填 SOCKS5 端口。最省事的统一解法不是一个个去软件里填 `127.0.0.1:7897`，而是直接在 Clash Verge Rev 或 FlClash 里按需打开 **TUN 模式**（详情见 [Clash 机场使用指南](/tutorials/clash-airport-guide/)）。
2. **Chrome / Edge 访问 YouTube 或 Google 偶发卡顿与 QUIC（HTTP/3）冲突**：现代浏览器默认开启基于 UDP 的 QUIC（HTTP/3）协议。如果你的客户端没开 UDP 转发，或者当前节点/内网对 UDP 限速严重，浏览器就会在 QUIC 上反复超时回退，表现为网页卡几秒才出来。除了确认节点支持 UDP，遇到极度受限内网时，也可以在浏览器地址栏输入 `chrome://flags/#enable-quic` 将其临时设为 `Disabled` 测试对比。
3. **苹果 iCloud 专用代理（Private Relay）与代理客户端冲突**：iPhone 和 Mac 用户如果开通了 iCloud+ 并打开了“专用代理”，Safari 浏览器的流量会优先被苹果接管，导致你在 Stash 或 Shadowrocket 里设好的分流规则在 Safari 里莫名失效，甚至网页打不开。使用第三方代理客户端时，建议在系统设置的 iCloud 选项里关闭“专用代理”。
4. **浏览器里的老代理插件忘了关**：以前装过 SwitchyOmega、ZeroOmega 或某些“科学上网扩展”的用户，只要在浏览器里开着它们，优先级就会盖过操作系统的系统代理。换成现代桌面客户端后，把这些浏览器插件一律切回“系统代理”或干脆卸载，整个网络会干净利落得多。

## 常见问题解答（FAQ）

### 为什么同一条订阅链接，在手机小火箭上能正常用，导入电脑 Clash 却报错或节点全空？
最常见的原因有两个：一是电脑上装的是早已停更的原版 Clash for Windows（它不认识 VLESS Reality、Hysteria2、SS-2022 或 AnyTLS 等现代协议）；二是那条链接末尾带着强制参数（比如只返回 Base64 纯节点列表），塞进只认 Clash YAML 的配置栏自然报错。把电脑端换成基于 Mihomo 内核的 Clash Verge Rev 或 FlClash，并复制通用自适应/Clash 专用链接，基本立刻解决。

### Mihomo（Clash.Meta）内核和 sing-box 内核哪个兼容性更好？
两者都是 2026 年最活跃的现代代理内核，对 SS/SS-2022、VMess、Trojan、VLESS Reality、Hysteria2、TUIC 的协议覆盖都很完整。真正的区别在于生态习惯：Mihomo 原生兼容机场普及率最高的 Clash YAML 订阅，拿来就能用；sing-box 采用 JSON 结构化配置，内存占用更低、全平台代码统一性极强，适合机场原生提供 sing-box 订阅或使用 Hiddify/Karing 等聚合客户端的用户。

### 如果一家机场还在下发 SSR（ShadowsocksR）节点，新客户端不支持怎么办？
SSR 上游项目早就彻底停止维护，现代主流内核（尤其是 sing-box）已经逐步移除或弱化对 SSR 的支持。如果机场同时提供 SS、Trojan 或 VLESS 节点，直接切过去用现代协议即可；如果某家服务商全站只剩 SSR，说明其基础设施多年未更新，从安全性与抗阻断能力考虑都建议尽快更换服务商。

### iPhone / iPad 上的 Shadowrocket、Stash 和 Quantumult X 怎么选不踩坑？
Shadowrocket（小火箭）对通用 Base64 订阅和新协议（如 VLESS Reality、Hysteria2）跟进极快、价格亲民、新手上手最简单；Stash 原生兼容 Clash YAML 配置与 Mihomo 语法，最适合电脑端用 Clash Verge 的用户实现全端规则同步；Quantumult X 擅长重写脚本和去广告，但配置门槛高、对部分最新传输协议的跟进速度与原生订阅格式要求更挑剔，新手慎选。

### 电脑里同时装了 V2RayN 和 Clash Verge Rev，会互相打架吗？
装在硬盘里不冲突，但绝不能同时打开两者的“系统代理”或“TUN 模式”。它们都会去改操作系统的代理注册表，甚至争抢 `7890`、`7897`、`10808` 等本地监听端口，导致浏览器频繁报错无法连接代理服务器。同一时间只留一个客户端运行并接管代理，另一个彻底退出即可。

### 为什么我在 MacBook（M1/M2/M3/M4 芯片）上装的代理软件特别耗电、风扇偶尔狂转？
九成是下载安装包时手滑选了 Intel 架构（`x86_64` / `amd64`），导致系统一直靠 Rosetta 2 转译运行代理内核，转发高带宽流量时 CPU 占用翻倍。卸载后去官方 GitHub Release 重新下载文件名带 `arm64` 或 `aarch64` 的 Apple Silicon 原生版本，耗电和发热会立刻降下来。
