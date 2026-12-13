---
title: "Clash Meta（mihomo）内核与机场教程：协议优势、YAML 配置实战与全平台客户端选型"
seoTitle: "Clash Meta机场教程：mihomo内核协议、MRS规则集与客户端选型｜机场地图"
description: "讲透 Clash Meta（现已更名 mihomo）内核为何成为当前机场生态主力，涵盖 VLESS Reality、Hysteria2、TUIC、dialer-proxy 链式落地、Sniffer 嗅探、MRS 二进制规则集、DNS 防泄露配置及全平台客户端搭配方案。"
slug: "clients/clash-meta"
permalink: "/clients/clash-meta/"
category: "clients"
categoryLabel: "客户端教程"
pageType: "tutorial"
primaryKeyword: "Clash Meta机场"
secondaryKeywords: ["mihomo内核", "Clash.Meta教程", "mihomo机场订阅", "Clash Meta客户端", "mihomo配置文件"]
directAnswer: "Clash Meta 现已正式更名为 mihomo（GitHub 仓库 `MetaCubeX/mihomo`），是目前最活跃、生态最成熟的 Clash 规则代理内核。相比已归档停更的原版 Clash 内核，它完整支持 VLESS Reality、Hysteria2、TUIC v5、WireGuard 等现代抗干扰协议以及超低内存占用的 MRS 二进制规则集。普通用户无需折腾命令行，直接安装内置 mihomo 的图形客户端（桌面选 Clash Verge Rev，安卓选 CMFA/FlClash，iOS 选兼容度高的 Stash）并导入机场 Clash Meta 订阅即可。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: true
popular: true
platform: "全平台"
tags: ["Clash Meta", "mihomo", "Clash机场", "Hysteria2", "VLESS Reality", "规则分流", "MRS规则集"]
relatedPaths:
  - "/clients/clash-verge/"
  - "/clients/clash-for-windows/"
  - "/clients/sing-box/"
  - "/clients/android/"
  - "/clients/linux/"
  - "/protocols/"
  - "/tutorials/client-compatibility/"
  - "/tutorials/subscription-import/"
references:
  - "mihomo 官方 GitHub 仓库：https://github.com/MetaCubeX/mihomo"
  - "mihomo 官方 Wiki 文档：https://wiki.metacubex.one/"
  - "Clash Verge Rev 官方仓库：https://github.com/clash-verge-rev/clash-verge-rev"
  - "MetaCubeX 规则集仓库：https://github.com/MetaCubeX/meta-rules-dat"
faqs:
  - question: "Clash Meta 和 mihomo 是同一个东西吗？为什么机场后台有的写 Clash Meta，有的写 mihomo？"
    answer: "完全是同一个内核项目。原 Clash.Meta 社区开发团队在原版 Clash 归档后进行了品牌更名，将项目仓库和二进制名称正式改为 `mihomo`（归属 MetaCubeX 组织）。因为很多机场用户面板的文案习惯沿用老叫法，后台写“Clash Meta 订阅”“Mihomo 订阅”或“新版 Clash 订阅”指的都是同一套现代 YAML 配置规范。"
  - question: "普通电脑或手机用户需要自己去 GitHub 单独下载 mihomo 内核吗？"
    answer: "完全不需要。桌面端安装 Clash Verge Rev、Clash Nyanpasu 或支持多内核的 v2rayN，安卓端安装 Clash Meta for Android（CMFA）或 FlClash，这些图形客户端都已经把最新版 mihomo 内核打包进安装包里了，导入订阅就能直接用。只有 Linux 无桌面服务器、Docker 容器或 OpenWrt 软路由玩家才需要单独下载 mihomo 二进制文件。"
  - question: "机场同时给了“旧版 Clash 订阅”和“Clash Meta 订阅”两个地址，复制哪个更好？"
    answer: "只要你的客户端内置的是 mihomo 内核（如 Clash Verge Rev、CMFA、FlClash、新版 Stash），无脑复制“Clash Meta 订阅”（或通用自动识别订阅）。老旧的“Clash 订阅”为了防止停更的老版 CFW 报错崩溃，机场后端通常会把 VLESS Reality、Hysteria2、TUIC 等新协议节点全部过滤隐藏掉，复制旧链接等于白白少了一大半高速抗封锁节点。"
  - question: "mihomo 配置里的 fake-ip 和 redir-host 两种 DNS 模式有什么区别？日常选哪个？"
    answer: "fake-ip 在收到域名请求时会瞬间下发一个保留网段（如 `198.18.0.1/16`）的虚拟 IP，省去本地等待上游 DNS 返回真实 IP 的延迟，响应快且能从根源杜绝本地 DNS 泄露，是绝大多数场景的默认首选；redir-host 必须先拿到真实 IP 再建连，速度略慢，只适合极少数对虚拟 IP 极度敏感的老旧内网系统或特殊软路由拓扑。"
  - question: "什么是 MRS 二进制规则集？比老版 YAML 文本规则集好在哪？"
    answer: "老版 Clash 的 `rule-providers` 依赖纯文本 YAML 文件，动辄几万条域名和 IP 段，客户端启动时要逐行解析、构建匹配树，在手机和低配软路由上既慢又吃内存。mihomo 引入的 MRS（Meta Rule Set）是预编译好的二进制规则文件，几万条规则毫秒级加载，内存占用能降一半以上，目前主流开源规则仓库（如 MetaCubeX/meta-rules-dat）都已直接提供 `.mrs` 下载。"
  - question: "mihomo 和 sing-box 两个现代内核现在怎么选？谁更强？"
    answer: "两者对 VLESS Reality、Hysteria2、TUIC 等新协议的支持几乎齐头并进。差别在于生态和上手门槛：mihomo 延续了 Clash YAML 语法，99% 的国内机场都原生直出它的订阅，策略组可视化与覆写生态最成熟；sing-box 使用更严谨的 JSON 配置，性能与移动端内存控制极佳，适合追求极简架构或自己写全套配置的进阶玩家。普通机场用户优先选 mihomo 生态最省心。"
  - question: "为什么我在终端用 curl 拉取机场订阅，拿回来的节点比 Clash Verge Rev 里少了一半？"
    answer: "因为现在很多机场后端会根据 HTTP 请求头里的 `User-Agent` 判断客户端能力。用默认 `curl` 拉取时，机场认不出你支持 mihomo，出于防报错考虑就只下发最老的 Shadowsocks/Trojan 节点。手动拉取时加上 `-A \"clash.meta\"` 或 `-A \"mihomo\"` 请求头，就能完整拿到所有新协议节点。"
howToSteps:
  - name: "根据设备挑选内置 mihomo 内核的图形外壳"
    text: "Windows/macOS/Linux 桌面端优先安装 Clash Verge Rev；Android 安装 Clash Meta for Android（CMFA）或 FlClash；iOS 选用兼容 Clash Meta 语法的 Stash；Linux 服务器与软路由再单独部署官方 mihomo 二进制。"
  - name: "从机场后台复制 Clash Meta / mihomo 专用订阅"
    text: "核对机场面板提供的订阅按钮，优先选择标注 Clash Meta、mihomo 或自动识别的订阅链接，避免使用过滤掉新协议的旧版 Clash 链接或老旧第三方订阅转换后端。"
  - name: "检查 DNS（fake-ip）与流量嗅探（sniffer）开关"
    text: "确认配置中已开启 `enhanced-mode: fake-ip`、国内 DoH 分流解析与 `sniffer` 域名嗅探，防止运营商 DNS 污染与 Telegram 等直连 IP 应用的分流漏网。"
  - name: "按需启用 MRS 二进制规则集与策略组调优"
    text: "如果自行维护规则模板，优先采用 `format: mrs` 的二进制规则集降低内存开销；对 AI 工具与金融账号单独建立手动固定策略组，避免自动测速频繁切换出口 IP。"
  - name: "进阶按需配置 dialer-proxy 链式落地"
    text: "有纯净 IP 需求时，在自定义节点配置中添加 `dialer-proxy` 字段指向机场高速中转节点，实现“本地 → 机场专线 → 自建纯净落地 → 目标站点”的稳定链路。"
  - name: "保持内核跟随客户端同步更新并核查日志"
    text: "定期升级图形客户端或其内置 mihomo 核心版本，遇连接异常时打开内核日志检查协议握手、DNS 解析与规则命中状态。"
order: 8
---

只要你近两年折腾过机场订阅，几乎每天都会在教程、群聊和机场后台里撞见两个词：**Clash Meta** 和 **mihomo**。不少刚入门的朋友一听大家都在夸 mihomo，兴冲冲跑去 GitHub 搜名字、下载压缩包，解压出来一看——里面只有一个没有图标的命令行可执行文件，双击黑框一闪而过，顿时一头雾水：“这玩意到底怎么用？”

先把最核心的概念掰扯清楚：**Clash Meta（现已更名为 mihomo）是一个代理内核（Core），它不是带按钮的图形界面软件。**

你可以把它理解成汽车里的发动机，而平时你在电脑和手机上点鼠标、看延迟、切节点的 [Clash Verge Rev](/clients/clash-verge/)、CMFA、FlClash，则是装了方向盘和仪表盘的车身（GUI 图形外壳）。绝大多数普通用户根本不需要自己去单独下发动机，只要买一台装好了 mihomo 发动机的整车就行。

不过，哪怕你只打算用现成的图形客户端，搞懂 mihomo 到底比老 Clash 强在哪、它的配置文件怎么看、`dialer-proxy` 和 `sniffer` 这些招牌功能怎么用，也能让你在挑机场、写覆写规则和排查断流时少走 90% 的弯路。下面我们就把 mihomo 从底到面彻底拆开讲明白。

## 一、为什么整个机场生态都全面转向了 mihomo？

早年的原版 Clash 生态分成开源版和闭源的 Premium 版，后来原作者停止维护并归档了仓库。开源社区的开发者们接过火炬，在原版代码基础上持续开发出了 **Clash.Meta**，并在 2023 年底后正式更名为 **mihomo**（放在 `MetaCubeX/mihomo` 仓库下持续高频迭代）。

这几年网络环境变化很快，老旧协议动不动在晚高峰被限速或阻断，机场为了保证稳定纷纷上线了 VLESS Reality、Hysteria2、TUIC v5 这类新一代协议。老版 Clash 内核早已停更，根本不认识这些协议，而 mihomo 几乎是第一时间就全部跟进。看下面这张代差对比表，就能直观感受到为什么老内核已经没法用了：

| 对比维度 | 原版 Clash / Premium（已停更） | Clash Meta / mihomo（当前主力） | 对普通用户的实际体感 |
| --- | --- | --- | --- |
| VLESS + XTLS-Vision + Reality | 完全不支持 | **原生完整支持** | 无需自签域名也能伪装大站 TLS，抗封锁极强 |
| Hysteria / Hysteria2（QUIC） | 完全不支持 | **原生完整支持** | 弱网、高丢包宽带下提速明显，刷视频流畅 |
| TUIC v5 / AnyTLS / WireGuard | 不支持或残缺 | **原生完整支持** | 兼容更多小众精品线路与企业级中转方案 |
| 规则集格式与内存占用 | 纯文本 YAML，大规则极其吃内存 | 支持 **MRS 二进制规则集** | 几万条规则毫秒级加载，手机与软路由省电省内存 |
| 流量嗅探（Sniffer） | 仅闭源 Premium 有限支持 | **内置完善 Sniffer** | 修复 Telegram、游戏与透明代理按域名分流失效问题 |
| 链式代理（中转+落地） | 仅旧版 Relay 组，写法僵硬 | 灵活的 **`dialer-proxy`** | 三行配置就能把“机场高速专线 + 自购干净落地”串起来 |
| GeoSite / GeoIP 支持 | 仅原生支持 GeoIP | 原生支持 GeoSite、GeoIP、GeoLite2 | 直接用 `GEOSITE,cn`、`GEOSITE,openai` 就能写简洁规则 |
| 社区迭代与安全修补 | 已归档，不再修复漏洞 | 高频更新，及时适配新协议与新系统 | 长期用着安心，不会被新系统更新搞崩 |

如果你想顺带了解 VLESS Reality、Hysteria2、Trojan 这些协议本身的技术原理和适用网络环境，可以对照阅读 [代理协议专题总览](/protocols/) 和 [客户端与协议兼容性指南](/tutorials/client-compatibility/)。

## 二、全平台 mihomo 客户端选型矩阵：别再下错壳子

搞清楚“外壳 + 内核”的关系后，你只需要按自己手头的设备挑一个口碑好、维护勤快的图形客户端即可。下面这张表把目前各平台对 mihomo 生态支持最稳的方案都列出来了：

| 设备平台 | 首选客户端 / 方案 | 内核形态 | 适用人群与特点 | 详细教程入口 |
| --- | --- | --- | --- | --- |
| Windows / macOS / Linux 桌面 | **Clash Verge Rev** | 内置最新版 mihomo | Rust+Tauri 轻量框架，覆写（Merge/Script）最强，最推荐的桌面主力 | [Clash Verge Rev 教程](/clients/clash-verge/) |
| Windows / macOS / Linux 多内核 | **v2rayN（7.x+）** | 可自由切换 Xray / sing-box / mihomo | 适合同时用 V2Ray 通用订阅和 Clash 订阅、爱折腾多内核的用户 | [v2rayN 教程](/clients/v2rayn/) |
| Android 手机 / 平板 | **Clash Meta for Android（CMFA）** | 原生打包 mihomo | 老牌原生安卓外壳，界面极简省电，对 Clash 策略组支持完整 | [Android 客户端指南](/clients/android/) |
| Android / 跨平台统一 UI | **FlClash** | 内置 mihomo | Flutter 编写，手机和电脑界面几乎一模一样，颜值高、上手快 | [Android 客户端指南](/clients/android/) |
| iOS / iPadOS / Apple TV | **Stash**（付费买断） | 自研引擎高度兼容 Clash Meta 语法 | 苹果端对 Clash Meta YAML、覆写与脚本兼容度最高的客户端 | [Stash 教程](/clients/stash/) |
| Linux 无桌面服务器 / NAS | **mihomo 官方二进制 + systemd** | 纯命令行内核 + Web 面板 | 资源占用极低，配合 Metacubexd/Zashboard 网页控制台管理 | [Linux 客户端指南](/clients/linux/) |
| OpenWrt 软路由 | **OpenClash / Nikki / MihomoTProxy** | 调用 mihomo 内核 | 局域网全屋透明代理，手机电视无需装任何客户端 | [Linux 客户端指南](/clients/linux/) |

这里顺便提醒老玩家一句：如果你电脑里还躺着早已停更的 [Clash for Windows](/clients/clash-for-windows/)，千万不要去网上找所谓“手动把 mihomo 改名替换进 CFW 目录”的偏方，旧版前端根本解析不了新参数，TUN 动不动报错，直接平滑迁到 Clash Verge Rev 省心一百倍。

## 三、机场订阅里的隐藏门道：UA 识别与订阅转换避坑

很多人换了内置 mihomo 的客户端之后，依然发现节点列表里清一色是老 Shadowsocks，一个 Hysteria2 或 Reality 节点都没看见，于是怀疑机场缩水了。其实十有八九踩了下面两个坑之一：

### 1. 机场后台的 User-Agent（UA）识别机制

绝大多数主流机场（Xboard、V2Board、SSPanel）只提供一个“通用订阅链接”，后端通过 HTTP 请求头的 `User-Agent` 判断客户端能力：带 `clash-verge`、`mihomo`、`ClashMetaForAndroid` 时会下发全部 VLESS Reality、Hysteria2 新协议；用旧版 `ClashforWindows` 或命令行裸 `curl` 拉取时，后端怕报错会静默过滤新节点。因此 Linux 终端手动拉取时务必加 UA：

```bash
curl -L -A "clash.meta" "https://你的机场订阅链接" -o config.yaml
```

### 2. 别用过期的第三方“订阅转换”网站

网上的免费在线转换站大多还在跑老版 `subconverter`，根本不认识 `vless`、`reality-opts` 和 `hysteria2`，转换完新节点全被丢弃，还可能泄露订阅链接。想改分流规则，直接用原厂订阅配合客户端本地 Merge/Script 覆写最安全。选原生对 Clash Meta 友好的机场，可对照 [2026 机场排行榜](/airport-ranking/)：轻度入门看 [光年梯评测](/reviews/guangnianti/) 与 [极连云评测](/reviews/jilianyun/)，常规 100G–250G 月付对比 [快狸评测](/reviews/kuaili/)、[速界评测](/reviews/sujie/) 和 [边缘节点评测](/reviews/bianyuan-jiedian/)，大流量与重度开发留意 [可信云评测](/reviews/kexinyun/)。订阅格式辨别细节见 [机场订阅导入全流程](/tutorials/subscription-import/)。

## 四、看懂 mihomo YAML 骨架：一份干净可跑的现代配置长什么样？

很多新手一打开机场下发的 YAML 文件，看到密密麻麻几千行瞬间头大。其实删掉几百个节点和几千条纯文本规则之后，一份标准、现代的 mihomo 配置骨架总共就 7 块：基础全局参数、DNS、嗅探（Sniffer）、虚拟网卡（TUN）、节点列表（Proxies）、策略组（Proxy Groups）、规则集与分流规则（Rule Providers + Rules）。

下面是一份精简但完全符合现代 mihomo 规范的完整示例，建议收藏对照着看：

```yaml
mixed-port: 7897
allow-lan: false
mode: rule
log-level: info
ipv6: false
unified-delay: true
tcp-concurrent: true
find-process-mode: strict
global-client-fingerprint: chrome

external-controller: 127.0.0.1:9090
secret: "change-this-to-a-strong-password"

profile:
  store-selected: true
  store-fake-ip: true

sniffer:
  enable: true
  force-dns-mapping: true
  parse-pure-ip: true
  override-destination: true
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  skip-domain:
    - "Mijia Cloud"
    - "+.push.apple.com"

tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  strict-route: true
  dns-hijack:
    - "any:53"
    - "tcp://any:53"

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
  proxy-server-nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "+.stun.*.*"
    - "localhost.ptlogin2.qq.com"

rule-providers:
  private_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/private.mrs"
    path: ./ruleset/private_domain.mrs
    interval: 86400
  cn_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/cn.mrs"
    path: ./ruleset/cn_domain.mrs
    interval: 86400
  cn_ip:
    type: http
    behavior: ipcidr
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/cn.mrs"
    path: ./ruleset/cn_ip.mrs
    interval: 86400

rules:
  - RULE-SET,private_domain,DIRECT
  - RULE-SET,cn_domain,DIRECT
  - RULE-SET,cn_ip,DIRECT,no-resolve
  - MATCH,节点选择
```

把上面几个最容易被忽略但极其好用的开关单独拎出来点一下：
- **`unified-delay: true`**：开启统一延迟测速。老版测速会把 TCP 握手耗时混进去，容易让不同协议之间测速不公平；打开后改用去掉握手干扰的统一测速方式，节点快慢对比更真实。
- **`tcp-concurrent: true`**：开启 TCP 并发连接。当一个域名解析出多个 IP（比如 Cloudflare 或大型 CDN 站点）时，同时尝试连最快的那个 IP，首包打开速度肉眼可见地更干脆。
- **`global-client-fingerprint: chrome`**：统一伪装 TLS 客户端指纹为 Chrome 浏览器，搭配 VLESS Reality / Trojan 等协议时隐蔽性更好。
- **`store-selected: true`**：记住你上次手动选过的节点，重启软件或电脑后不会每次都重置回列表第一个节点。

## 五、mihomo 三大杀手锏特性实战

哪怕你是普通订阅用户，下面这三个 mihomo 标志性特性也绝对值得花五分钟掌握，关键时刻能帮你解决非常棘手的真实痛点。

### 杀手锏 1：`dialer-proxy` 链式代理——给机场专线接上“自建纯净落地 IP”

如果你平时深度使用 ChatGPT、Claude、PayPal、美区银行、TikTok 运营或者跨境电商后台，一定被“机场万人骑 IP 触发风控”折磨过。自己买一台海外纯净住宅 IP 或冷门机房 VPS 当落地，IP 是干净了，但国内晚高峰直连那台小鸡卡得根本打不开网页。

mihomo 的 **`dialer-proxy`** 完美解决了这个死结：你可以让数据先坐机场的高速专线飞到香港或新加坡，再从机场出口跳到你的纯净落地 VPS，最后以纯净 IP 的身份访问目标网站。

写法极其清爽，只需要在你的落地节点配置里多加一行 `dialer-proxy`：

```yaml
proxies:
  # 你的机场中转节点（通常已在订阅里，这里仅作示意）
  - name: "🇭🇰 机场香港专线 01"
    type: ss
    server: hk-transit.example.com
    port: 10086
    cipher: aes-128-gcm
    password: "your-password"

  # 你自己买的家宽/纯净 VPS 落地节点
  - name: "🏠 美国纯净落地"
    type: vless
    server: clean-us-vps.example.com
    port: 443
    uuid: "11111111-2222-3333-4444-555555555555"
    network: tcp
    tls: true
    servername: "www.microsoft.com"
    flow: xtls-rprx-vision
    client-fingerprint: chrome
    reality-opts:
      public-key: "your-reality-public-key"
      short-id: "abcd1234"
    dialer-proxy: "🇭🇰 机场香港专线 01" # 关键一行：也可以直接填一个策略组名，如 "前置中转组"
```

**老手进阶技巧**：`dialer-proxy` 后面不仅能写单个节点名，还能直接填一个**策略组名字**（比如新建一个 `前置中转组`，里面放机场的 5 条香港/新加坡节点）。这样万一某条香港节点临时维护，你只需要在 `前置中转组` 里切一下前置节点，不需要改配置文件，你的纯净落地 IP 全程保持纹丝不动！

### 杀手锏 2：`sniffer` 流量嗅探——专治 Telegram 与直连 IP 应用分流失效

你有没有遇到过这种怪事：规则里明明写了某个海外域名走代理，或者在软路由上开了透明代理，结果某些 App（最典型的是 Telegram 客户端、部分手机游戏、自带 DoH 的浏览器）就是不走规则，直接连不上或者全走了兜底 `MATCH`？

原因是这些软件绕过了系统 DNS，直接拿着目标服务器 IP 发包。内核只看到一串数字 IP，根本不知道它要访问什么域名，自然匹配不到你的 `DOMAIN-SUFFIX` 规则。

打开 `sniffer` 之后，mihomo 会在 TLS 的 ClientHello（SNI）或 HTTP 请求头握手阶段，把数据包里携带的真实目标域名“嗅探”还原出来，重新拿这个域名去跑一遍分流规则。不过要注意在 `skip-domain` 里把像 `Mijia Cloud`（米家智能家居）和 `+.push.apple.com`（苹果推送）这类对非标准 TLS 敏感的域名排除掉，防止误伤导致智能家居离线或 iOS 推送延迟。

### 杀手锏 3：`rule-providers` + MRS 二进制规则集——告别启动慢与内存暴涨

以前在老版 Clash 配置里，有人为了追求精细分流，往 `rules` 里直接塞进了三四万行文本，或者挂了十几个大型 `.yaml` 远程规则集。每次打开软件，CPU 飙到 100% 卡好几秒，在 512MB 内存的硬路由或者安卓手机上直接 OOM 闪退。

换成 mihomo 的 `format: mrs` 二进制规则集后，规则在云端就已经预编译成紧凑的二进制前缀树（Trie）或基数树，内核加载时几乎零解析成本，内存占用断崖式下降。注意两点细节：
1. `behavior: domain` 的 `.mrs` 文件只能装域名规则，`behavior: ipcidr` 的只能装 IP 段规则，不能混装；
2. 对于 `cn_ip` 这种 IP 类规则集，在 `rules` 里引用时务必加上 **`no-resolve`**（写成 `RULE-SET,cn_ip,DIRECT,no-resolve`），意思是如果前面的域名规则没命中、当前请求还是个域名，不要为了检查它是不是中国 IP 而强行在本地做一次 DNS 解析，直接跳过让后面的规则处理，否则极易引起 DNS 泄露和访问变慢。

## 六、mihomo 策略组类型全解析：为什么“负载均衡”常常越用越慢？

看懂了基础骨架和三大特性之后，还有一个每天都在用、却很少有人彻底弄明白的模块——**策略组（`proxy-groups`）**。很多机场一口气给你塞十几个策略组，名字起得五花八门，其实底层在 mihomo 里就只有几种核心类型，搞懂每种类型的真实行为，你就能精准避开很多莫名其妙的断流和封号坑：

| 策略组类型 | 英文标识 | 实际运行逻辑 | 最适合的场景 | 容易踩的坑 |
| --- | --- | --- | --- | --- |
| 手动选择 | `select` | 完全听你的，点哪个节点就死死锁在哪个节点上 | AI 工具（ChatGPT/Claude）、海外银行、跨境店铺、主力固定节点 | 节点临时维护时不会自己切，需要手动换一条 |
| 自动测速 | `url-test` | 按设定间隔定时测速，自动切到当前延迟最低的节点 | 日常刷网页、看视频、查资料 | 如果 `tolerance` 容差设得太小，会高频来回跳节点触发风控 |
| 故障转移 | `fallback` | 按列表从上到下顺序使用，只有当前第一顺位彻底挂了才切第二顺位 | 既想要稳定固定 IP、又怕单条线路半夜宕机的办公场景 | 排在第一位的节点就算晚高峰变慢但没断，也不会自动切换 |
| 负载均衡 | `load-balance` | 把不同连接分散到组内多个节点同时跑 | 极少数纯并发爬虫或大文件多线程下载 | **日常上网大忌**：同一个网页的图片和接口从不同国家 IP 发出，秒触发验证码 |

### 写策略组时两个让体验翻倍的实战细节

- **`tolerance`（延迟容差）**：在 `url-test` 组里建议保留 `50`–`100` ms，只有新节点比当前节点快出超过容差才切换，避免在 48ms 和 51ms 之间来回跳动影响视频与语音。
- **`include-all` 搭配正则 `filter`**：用 `filter: "(?i)日本|JP|Japan"` 和 `exclude-filter: "倍率|过期|剩余"` 即可自动按地区收纳节点、剔除提示信息节点，机场增删节点时无需手工维护名单。

## 七、分流规则语法速查与执行顺序避坑

mihomo 处理每一条网络请求时，遵循的是非常死板的**“自上而下、首次命中即停止”**原则。也就是说，排在第一行的规则权力最大，一旦命中就直接执行对应动作，下面还有几万条规则连看都不会看一眼。

平时写自定义覆写或者排查分流误判时，最常用的 9 种规则类型看下面这张表就够用了：

| 规则类型 | 写法示例 | 匹配逻辑 | 实战注意事项 |
| --- | --- | --- | --- |
| `DOMAIN` | `DOMAIN,api.openai.com,AI节点` | 精确匹配完整域名 | 只命中这一个子域名，不匹配主域名和其他子域名 |
| `DOMAIN-SUFFIX` | `DOMAIN-SUFFIX,github.com,节点选择` | 匹配主域名及所有子域名 | **最常用、最稳妥**，一条就能盖住全站 |
| `DOMAIN-KEYWORD` | `DOMAIN-KEYWORD,google,节点选择` | 只要域名里包含该关键词就命中 | 容易误伤（比如国内站域名里碰巧带该词），少用为妙 |
| `IP-CIDR` | `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve` | 匹配 IPv4 网段 | 除非确定要按 IP 分流，否则**末尾务必加 `no-resolve`** |
| `IP-CIDR6` | `IP-CIDR6,fe80::/10,DIRECT,no-resolve` | 匹配 IPv6 网段 | 本地链路与局域网 IPv6 直连必备 |
| `PROCESS-NAME` | `PROCESS-NAME,qbittorrent.exe,DIRECT` | 按本地发起请求的进程名分流 | **极其好用**：让下载工具、游戏客户端或特定软件强制直连或走指定节点 |
| `RULE-SET` | `RULE-SET,cn_domain,DIRECT` | 引用 `rule-providers` 中的远程规则集 | 推荐搭配 `format: mrs`，兼顾精准与低内存 |
| `GEOSITE` / `GEOIP` | `GEOSITE,cn,DIRECT` / `GEOIP,CN,DIRECT` | 调用内置 Geo 数据库分流 | 写法最简短，但依赖本地数据库按时更新 |
| `MATCH` | `MATCH,节点选择` | 兜底规则，前面全没命中的全走这里 | **必须放在整个 `rules` 列表的最后一行** |

### 写 `PROCESS-NAME` 跨平台与 `no-resolve` 避坑

用 `PROCESS-NAME` 让下载工具或游戏强制直连时注意系统差异：Windows 必须带 `.exe`（如 `steam.exe`），macOS/Linux 直接写进程名（如 `curl`），手机端通常不支持该规则，直接用安卓分应用代理即可。

此外，`IP-CIDR` 与 `GEOIP` 末尾务必加 `,no-resolve`：否则域名请求还没走到后面的域名规则，内核就会被迫先在本地做一次 DNS 查询来比对 IP，既拖慢首屏又容易导致 DNS 泄露。

## 八、DNS 架构深度对比：`fake-ip` vs `redir-host` 与防泄露要点

mihomo 的 DNS 模块功能非常强大，也是新手最容易抄错配置把网搞瘫痪的重灾区。先看两种核心模式的对比：

| 对比项 | `enhanced-mode: fake-ip`（默认推荐） | `enhanced-mode: redir-host`（传统模式） |
| --- | --- | --- |
| 工作原理 | 收到域名瞬间返回 `198.18.0.1/16` 假 IP，远程节点再做真实解析 | 必须先由本地 DNS 解析出真实 IP，再据此分流建连 |
| 打开网页首包速度 | **极快**（本地零等待上游 DNS 往返） | 较慢（每次新域名都要等真实解析完成） |
| 防 DNS 泄露能力 | **极强**（海外域名根本不在本地解析） | 依赖 `fallback` 和 `fallback-filter` 精细调优，配错就泄露 |
| 规则匹配准确度 | 高（内核直接保留域名映射表） | 易受本地缓存与多域名共享 CDN IP 干扰 |
| 兼容性短板 | 少数内网认证、老银行插件、部分游戏反作弊不认假 IP | 几乎无假 IP 兼容问题，但容易遭遇 DNS 污染 |
| 解决办法 | 把挑剔域名加入 `fake-ip-filter` 即可兼得鱼和熊掌 | 需严格配置 `nameserver-policy` 与 DoH/DoT |

除了选对 `fake-ip`，还有三个 DNS 坑一定要避开：
1. **`default-nameserver` 只能填纯 IP，不能填域名**：它是用来解析下面 `nameserver` 里那些 DoH 域名（比如 `doh.pub`、`dns.alidns.com`）的“引导 DNS”。如果你在 `default-nameserver` 里也填了域名，就成了“先有鸡还是先有蛋”的死循环，直接导致全网解析失败。
2. **务必配置 `proxy-server-nameserver`**：这个字段专门负责解析你机场节点本身的服务器域名（比如 `hk01.airport.com`）。把它明确指定为国内加密 DoH（`https://doh.pub/dns-query`、`https://dns.alidns.com/dns-query`），就能保证即便在复杂网络下，节点入口域名也不会解析失败或者绕道海外导致中转变慢。
3. **关闭无用 IPv6 解析**：如果你所在宽带或机场节点并不完善支持 IPv6，把配置顶部和 `dns` 里的 `ipv6` 都设为 `false`，能直接省掉大量等待 AAAA 记录超时的无谓卡顿。

## 九、Linux 服务器 / 软路由纯命令行部署与内核版本避坑

在 Ubuntu/Debian 服务器、树莓派或软路由上跑纯命令行 mihomo 前，先认准版本后缀避免 `Illegal instruction` 报错：日常主力一律选 **Stable 正式版**而非每日构建的 Alpha 测试版；x86-64 处理器若较老或不确定指令集，直接选带 **`compatible`** 后缀最稳（近几年主流 CPU 可选 `v3`）；内核只从 `MetaCubeX/mihomo` 官方仓库下载，切勿用来源不明的魔改版。

确认好架构包后，按下面步骤 5 分钟完成后台部署：

1. 去 `MetaCubeX/mihomo` Releases 下载对应架构的二进制（常见 x86_64 选 `mihomo-linux-amd64-compatible-v*.gz`，ARM64 选 `mihomo-linux-arm64-v*.gz`），解压后放到 `/usr/local/bin/mihomo` 并赋予执行权限 `chmod +x /usr/local/bin/mihomo`。
2. 创建配置目录 `/etc/mihomo`，把你的 `config.yaml` 放进去（先用 `/usr/local/bin/mihomo -t -d /etc/mihomo` 测试配置语法有没有报错）。
3. 写入 systemd 服务文件 `/etc/systemd/system/mihomo.service`：

```ini
[Unit]
Description=mihomo Daemon, Another Clash Kernel.
After=network.target NetworkManager.service systemd-networkd.service iwd.service

[Service]
Type=simple
LimitNPROC=500
LimitNOFILE=1000000
CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_RAW CAP_NET_BIND_SERVICE CAP_SYS_TIME CAP_SYS_PTRACE CAP_DAC_READ_SEARCH CAP_DAC_OVERRIDE
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_RAW CAP_NET_BIND_SERVICE CAP_SYS_TIME CAP_SYS_PTRACE CAP_DAC_READ_SEARCH CAP_DAC_OVERRIDE
Restart=always
ExecStartPre=/usr/bin/sleep 1s
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
ExecReload=/bin/kill -HUP $MAINPID

[Install]
WantedBy=multi-user.target
```

4. 执行 `sudo systemctl daemon-reload && sudo systemctl enable --now mihomo` 启动服务，用 `journalctl -u mihomo -f` 就能实时看运行日志。
5. 需要图形化切节点和看连接时，在浏览器打开开源 Web 面板 **Zashboard** 或 **Metacubexd**，填入你的 `external-controller` 地址和 `secret` 密码即可。

**安全底线千万记牢**：如果是部署在带公网 IP 的云服务器或软路由上，`external-controller` 绝对不要裸奔写成 `0.0.0.0:9090` 还不设 `secret` 密码！否则全网扫描器分分钟连进你的控制面板，直接把你的机场订阅配置和全部节点密码一键拖走。只监听 `127.0.0.1:9090`（需要远程管理时走 SSH 端口转发或内网穿透）是最稳妥的做法。

## 十、mihomo 高频排错对照表

内核层面的报错信息其实都非常直白，只要打开日志（Logs）对照下面这张表，基本都能一针见血定位问题：

| 常见日志报错 / 现象 | 真正原因 | 直接修复方案 |
| --- | --- | --- |
| `unsupported proxy type: hysteria2 / vless` | 跑的还是停更的老版 Clash 内核，或版本过于陈旧 | 确认客户端内核已切到最新版 mihomo，或升级客户端版本 |
| `parse config error: yaml: line XX` | YAML 缩进错乱、混入了 Tab 键或中文符号 | 用编辑器把 Tab 转成 2 个空格，检查冒号后面是否漏了空格 |
| `initial rule error: rule-set xxx not found` | `rules` 里引用了某个规则集名，但 `rule-providers` 里拼写不一致或下载失败 | 检查名称大小写是否完全一致；查看规则集 URL 是否被墙导致初次拉取失败 |
| `proxy group [xxx] not found` | 规则最后指向的策略组名称在 `proxy-groups` 里不存在 | 对照机场策略组真实名称（注意前后空格和 emoji）修正 |
| `dns: lookup xxx: i/o timeout` | `default-nameserver` 填了不可达的国外 DNS，或写了域名造成死循环 | 改为 `223.5.5.5` 与 `119.29.29.29` 等国内稳定 IP DNS |
| 启动后内存占用异常飙升到几百 MB | 配置里挂了十几个超大的纯文本 YAML 规则集或未关闭过量日志 | 改用 `format: mrs` 二进制规则集，并将 `log-level` 调回 `warning` 或 `info` |
| 订阅更新报错或节点数为 0 | 订阅链接过期、域名被拦截或 UA 被过滤 | 对照 [订阅更新失败排查](/troubleshooting/subscription-failed/) 与 [节点连接失败排查](/troubleshooting/connection-failed/) 逐项核查 |

## 十一、客观聊聊取舍：mihomo 强在哪，又该什么时候考虑 sing-box？

把 mihomo 夸了一整篇，最后也说点大实话。没有任何一套内核能通吃所有场景，把目前最火的两个现代内核放到一张表里对比，你就能一眼看出自己该站哪边：

| 对比维度 | mihomo（原 Clash.Meta） | [sing-box](/clients/sing-box/) |
| --- | --- | --- |
| 配置文件格式 | YAML（人类手写友好，但对缩进极其敏感） | JSON（结构严格、机器生成友好，手写略繁琐） |
| 机场原生订阅生态 | **绝对主流**，99% 机场直接下发完整策略组与规则 | 部分机场已原生支持，但覆盖率仍略低于 Clash Meta |
| 规则集与内存控制 | 支持 MRS 二进制规则集，常规运行 40–80MB | SRS 二进制规则集，在极端低内存设备（如 iOS NE 扩展）更有优势 |
| 链式代理与覆写体验 | `dialer-proxy` 与 GUI 覆写脚本生态最成熟 | 支持 `detour` 链式出站，但桌面图形外壳生态不如 Clash 丰富 |
| 适合人群 | 绝大部分日常机场订阅用户、偏好可视化策略组切节点 | 追求极简架构的开发者、自建多协议玩家、重度移动端省电党 |

说到底，mihomo 最大的护城河就是**生态惯性与极低的折腾成本**——全网几乎每一家机场都原生输出 Clash Meta YAML 订阅，客户端覆写、规则集、策略组图标、链式代理文档满地都是，遇到问题随便一搜就有答案。而且普通用户根本不用二选一：桌面端平时用 Clash Verge Rev 跑 mihomo，电脑上再备一个支持多内核的 [v2rayN](/clients/v2rayn/)，同时挂着 Xray、sing-box 和 mihomo 按需切换，怎么顺手怎么来。

## 十二、延伸阅读

- 桌面端保姆级实操：[Clash Verge Rev 完整配置教程](/clients/clash-verge/)
- 停更老软件安全撤离：[Clash for Windows 停更说明与迁移指南](/clients/clash-for-windows/)
- 另一套现代内核生态：[sing-box 使用教程](/clients/sing-box/)
- 多内核轻量桌面客户端：[v2rayN 使用教程](/clients/v2rayn/)
- 挑选原生支持 mihomo 的机场：[2026 机场排行榜](/airport-ranking/) ｜ [代理协议专题总览](/protocols/)
