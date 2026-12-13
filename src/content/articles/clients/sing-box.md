---
title: "sing-box 使用教程：新一代通用代理平台安装、机场订阅配置与全平台实战"
seoTitle: "sing-box使用教程：sing-box机场订阅配置与全平台客户端指南｜机场地图"
description: "全面讲解新一代通用代理内核 sing-box 的架构优势、全平台官方客户端（SFA/SFI/SFM/Linux CLI）部署方式、sing-box 机场 JSON 订阅导入、TUN 模式与规则集（SRS）配置实践。"
slug: "clients/sing-box"
permalink: "/clients/sing-box/"
category: "clients"
categoryLabel: "客户端教程"
pageType: "tutorial"
primaryKeyword: "sing-box使用教程"
secondaryKeywords: ["sing-box机场", "sing-box订阅", "sing-box配置文件", "sing-box客户端"]
directAnswer: "sing-box 是定位为“通用代理平台”的新一代开源代理内核，采用严格结构化的 JSON 配置与编译型规则集（SRS），内存占用极低且原生支持 VLESS Reality、Hysteria2、TUIC、ShadowTLS、WireGuard 等几乎全部现代协议。配合机场使用时，可直接用官方图形客户端（SFA/SFI/SFM）或 v2rayN 导入机场提供的 sing-box 订阅，或在 Linux/桌面端以 CLI 守护进程运行。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: false
popular: true
platform: "全平台"
tags: ["sing-box", "sing-box机场", "代理内核", "SRS规则集", "跨平台"]
relatedPaths:
  - "/clients/"
  - "/clients/linux/"
  - "/clients/v2rayn/"
  - "/clients/clash-meta/"
  - "/protocols/"
  - "/tutorials/client-compatibility/"
references:
  - "sing-box 官方文档：https://sing-box.sagernet.org/"
  - "sing-box GitHub 仓库：https://github.com/SagerNet/sing-box"
  - "sing-box 规则集（Rule-Set）规范：https://sing-box.sagernet.org/configuration/rule-set/"
faqs:
  - question: "sing-box 和 mihomo（Clash Meta）有什么区别？普通用户该怎么选？"
    answer: "mihomo 主打 Clash YAML 生态，几乎所有机场开箱即提供现成 Clash 订阅，对新手最友好；sing-box 采用严谨的 JSON 配置与二进制 SRS 规则集，内存占用更低、跨平台官方客户端（Android/iOS/macOS）原生统一，但配置语法版本演进较快，更适合愿意稍微折腾、看重极简高效或使用已提供原生 sing-box 订阅机场的用户。"
  - question: "为什么把机场的 Clash 订阅链接直接粘贴到 sing-box 官方客户端会报错？"
    answer: "sing-box 官方客户端（SFA/SFI/SFM）只解析标准的 sing-box JSON 配置文件，不能直接解析 Clash YAML 或 V2Ray Base64 订阅。使用前请先在机场后台寻找“sing-box 订阅”链接；如果机场未提供原生 sing-box 订阅，可以通过支持 sing-box 内核的第三方外壳（如 v2rayN、NekoBox、Karing）或可信自建转换服务生成 JSON 配置。"
  - question: "升级 sing-box 版本后，旧的 JSON 配置文件突然报错无法启动怎么办？"
    answer: "sing-box 在大版本演进（例如 1.8 → 1.10 → 1.11/1.12）过程中会逐步弃用老字段（如早期 GeoIP/GeoSite 迁移为 rule-set，或 1.11 起调整 inbound嗅探与特殊出站路由动作 `route.action`）。升级前建议先用命令行 `sing-box check -c config.json` 校验配置，并同步更新机场订阅模板或参考官方 Migration 文档微调字段。"
  - question: "iOS 端使用 sing-box（SFI）需要付费吗？"
    answer: "sing-box 官方苹果客户端（SFI / SFM）在非国区 App Store 是免费开源提供的，不需要像小火箭或 Stash 那样额外花钱买断，但下载依然需要一个非中国大陆区的 Apple ID。"
  - question: "为什么开启 sing-box 后，国内网站打得开，但所有海外网站报错或者规则集一直下载失败？"
    answer: "大概率是 `route.rule_set` 里配置的远程 `.srs` 规则集地址（通常是 GitHub Raw）在首次启动时走直连拉取被阻断了。确保在 `rule_set` 里把 `download_detour` 指向你的代理出站（或可直连的镜像），并确认本机已能先建立基础代理通道。"
  - question: "Linux 服务器或软路由部署 sing-box 时，TUN 模式启动报权限不足或路由环路怎么处理？"
    answer: "systemd 服务需要 `CAP_NET_ADMIN` 和 `CAP_NET_BIND_SERVICE` 权限（或以 root 运行），且在 `inbounds` 的 TUN 配置中必须开启 `auto_route: true` 与 `strict_route: true`；同时在 `route` 中设置 `auto_detect_interface: true`，防止代理出站流量又被 TUN 网卡吸回去形成死循环。"
howToSteps:
  - name: "根据操作系统选择对应的 sing-box 形态"
    text: "Android 从 GitHub/F-Droid 安装 SFA，iOS/macOS 从外区 App Store 安装 SFI/SFM，Windows/Linux 桌面可配合 v2rayN 或命令行运行，Linux 服务器则通过官方源安装 CLI。"
  - name: "获取机场的 sing-box 专用 JSON 订阅"
    text: "登录机场用户面板，确认是否提供原生 sing-box JSON 订阅链接；若机场仅提供通用或 Clash 订阅，建议优先用内置 sing-box 内核的 v2rayN 或改用 Clash Verge Rev。"
  - name: "导入远程 Profile 并校验配置合法性"
    text: "在图形客户端的 Profiles 页面选择“Remote（远程）”粘贴 sing-box 订阅 URL 并开启自动更新；命令行环境先用 `sing-box check -c config.json` 检查是否存在语法或版本废弃字段。"
  - name: "配置二进制规则集（SRS）与 TUN/系统代理模式"
    text: "确认配置中的 `route.rule_set` 指向可访问的远程二进制 `.srs` 规则集并正确设置 `download_detour`，日常开启 TUN 或混合入站端口实现国内外精准分流。"
  - name: "验证节点连通性、分流命中与 DNS 防泄露"
    text: "通过仪表盘（Dashboard / Clash API）或内置测速挑选低延迟节点，实测海外站点、AI 服务与国内直连访问是否全部准确分流。"
  - name: "做好版本升级前的兼容性校验"
    text: "由于 sing-box 迭代节奏快，大版本更新前先备份当前可用 JSON，并用 `sing-box check` 检查废弃字段警告，避免升级后直接断网。"
order: 15
---

如果你这几年混过开源代理圈、折腾过 OpenWrt 软路由或者翻过 GitHub Release，**sing-box** 这个名字你一定绕不过去。由 SagerNet 团队主导开发的 sing-box，野心从第一天就写在了定位里：**Universal Proxy Platform（通用代理平台）**。它不是某个单一协议的修补匠，而是想用一套干净的 Go 代码架构，把客户端、服务端、全平台 GUI、TUN 虚拟网卡、现代传输协议和超低内存分流引擎彻底统一起来。

今天不仅官方维护着全套原生客户端（Android、iOS、macOS、tvOS、Linux），连 [v2rayN](/clients/v2rayn/)、NekoBox、Karing、OpenWrt 的 homeproxy 等一大批生态项目也都把 sing-box 当成了核心后端。

但我也得先把丑话说在前面：**sing-box 是把双刃剑**。它的优点极度耀眼——内存极省、iOS 官方客户端完全免费、二进制 `.srs` 规则集秒级加载、新协议永远第一梯队；但它的缺点同样扎手——**配置只认严格的 JSON，而且大版本演进非常激进，动不动就废弃旧字段**。如果你只想买完机场贴个链接十年不碰，[Clash Verge Rev](/clients/clash-verge/) 或 [Shadowrocket](/clients/shadowrocket/) 更省心；但如果你看重极致的资源占用、免费开源的苹果原生端、或者要在 Linux / 软路由上跑一套工业级稳定的代理底座，把 sing-box 吃透绝对物超所值。

这篇教程按真实部署和排错经验，把 sing-box 的全平台形态、机场订阅接入方式、1.11+ 现代 JSON 实战配置、SRS 规则集与 DNS 防泄露、Linux systemd 守护进程部署，以及升级踩坑排障矩阵一次讲透。

## 一、sing-box 全平台形态一览：先别下错软件

很多新手搜索 sing-box 时一脸懵：GitHub 上一堆包，App Store 里叫 `sing-box VT`，安卓叫 `SFA`，Windows 又没有官方独立 GUI。看懂下面这张全平台对照表，就不会下错工具：

| 操作系统 | 官方原生客户端 / 形态 | 推荐第三方图形外壳 | 获取渠道与授权 |
| :--- | :--- | :--- | :--- |
| Android | **SFA**（sing-box for Android） | NekoBox / Karing | GitHub Releases / F-Droid / Google Play（免费开源） |
| iOS / iPadOS / tvOS | **SFI**（App Store 名称：`sing-box VT`） | Karing | 非国区 App Store（**完全免费开源**，无需付费买断） |
| macOS | **SFM**（App Store 或官方 DMG 独立版） | [v2rayN](/clients/v2rayn/) macOS 版 | 外区 App Store / GitHub Releases（免费开源） |
| Windows | 纯命令行 CLI 二进制核心（无官方桌面 GUI） | **[v2rayN](/clients/v2rayn/)**（强烈推荐） | GitHub Releases（免费开源） |
| [Linux](/clients/linux/) 桌面/服务器 | 官方 `apt` / `rpm` / `AUR` / 二进制 + `systemd` | v2rayN Linux / Nekoray | 官方包仓库 / GitHub（免费开源） |
| OpenWrt 软路由 | `sing-box` 内核包 | homeproxy / PassWall2 | OpenWrt 软件源（免费开源） |

**特别提醒 macOS 用户**：SFM 有两个发行版——App Store 沙盒版和 GitHub 官网下载的独立版（Standalone）。如果你需要在 Mac 上使用更完整的系统级 TUN 接管能力且不想受沙盒权限掣肘，优先从 GitHub Release 下载独立版；如果图自动更新和 iCloud 同步方便，外区 App Store 版也完全够用。

## 二、为什么老玩家和低配设备都在往 sing-box 迁？

不是跟风，sing-box 在工程设计上确实解决了老一代内核的三个老大难问题：

1. **二进制规则集 `.srs` 彻底终结内存焦虑**：早期客户端加载全量 `geoip.dat` 和 `geosite.dat` 文本/原始数据文件时，光规则索引就要吃掉几十到上百 MB 内存，在只有 50MB 内存配额的 iOS Network Extension 和 128MB 内存的便宜路由器上动不动就 OOM 崩溃。sing-box 从 1.8 版本起主推预编译二进制规则集 **`.srs`（sing-box Rule-Set）**，启动加载耗时以毫秒计，iPhone 后台常驻内存经常压在 **15MB–25MB**，极其稳健。
2. **协议全家桶原生一锅端**：从传统的 Shadowsocks（含 SS-2022）、VMess、Trojan，到现代抗封锁主力 VLESS + XTLS-Vision + Reality、Hysteria2、TUIC v5、ShadowTLS v3、AnyTLS、WireGuard、SSH 出站，一个核心全搞定，不用像早期那样在 Xray 和 Clash 之间来回切内核（各协议技术原理可查阅 [代理协议知识库](/protocols/) 与 [sing-box 协议专题](/protocols/sing-box/)）。
3. **跨平台配置语法 100% 统一**：你在 Linux 服务器上写好的一份 JSON 分流逻辑，原封不动换个入站（把 Linux TUN 换成 SFI/SFA 默认入站），直接就能在 iPhone 和 Android 上跑，非常契合喜欢用 Git 版本控制管理规则的开发者。

## 三、配合机场使用 sing-box 的三种实战姿势

这是新手踩坑最多的环节：**把机场的 Clash YAML 链接或者 V2Ray Base64 链接直接贴进 SFA/SFI，点导入直接报 `invalid character` JSON 语法错误**。

记住一条铁律：**sing-box 官方客户端（SFA / SFI / SFM）只吃标准 sing-box JSON 配置文件，不认 Clash YAML，也不认 Base64 节点列表**。配合机场使用时，根据你所用机场的面板能力，按下面三种姿势对号入座：

### 姿势 1：机场后台直接提供原生 sing-box 订阅（最省心）

越来越多主流机场已经在用户中心增加了专门的“sing-box 订阅”入口。不管你用的是 [2026 机场排行榜](/airport-ranking/) 里的 [光年梯](/reviews/guangnianti/)、[极连云](/reviews/jilianyun/)、[快狸](/reviews/kuaili/)、[速界](/reviews/sujie/)、[边缘节点](/reviews/bianyuan-jiedian/) 还是 [可信云](/reviews/kexinyun/)，第一步都是登录官网面板，查看一键导入或订阅链接列表里有没有明确标注 **sing-box** 的选项（各家具体支持格式以官网面板实时显示为准）：

1. 复制机场后台的 **sing-box 订阅链接**。
2. 打开 SFA（Android）或 SFI/SFM（iOS/macOS），切到 **Profiles（配置）** 页，点新建 → 类型选 **Remote（远程）**。
3. 粘贴 URL，把 **Auto Update（自动更新）** 打开，间隔设为 `1440` 分钟（每天更新一次），保存。
4. 切回 **Dashboard（仪表盘）**，选中刚添加的配置，打开总开关并授予 VPN 权限。
5. 点进 **Groups（策略组）** 页，执行一次测速，选好日常节点与 AI/流媒体节点即可。

### 姿势 2：机场只有通用 / Clash 订阅，用第三方外壳接管 sing-box 内核（最稳妥）

如果机场后台暂时没有提供原生 sing-box JSON 订阅，别硬着头皮去网上找来历不明的在线订阅转换网站（把带 Token 的订阅链接贴给陌生公共转换站，存在订阅泄露风险）。更稳妥的做法是：

- **Windows / Linux / macOS**：直接用 **[v2rayN](/clients/v2rayn/)**，导入机场的通用订阅，在核心设置里把路由核心切到 `sing-box`，v2rayN 会自动在本地实时生成符合你当前 sing-box 版本的 JSON 配置，免去一切手写和版本迁移烦恼。
- **iOS / Android**：如果机场只给 Clash 订阅，iOS 直接用 [Stash](/clients/stash/) 或 [Shadowrocket](/clients/shadowrocket/)，或者用支持自动把 Clash/通用订阅转成 sing-box 内核的 Karing，比强行手工转换省心十倍。

### 姿势 3：自建转换脚本或手写 JSON 模板（极客与软路由首选）

如果你用的是 Linux 命令行、OpenWrt 软路由，或者想彻底掌控每一条 DNS 查询和分流规则，自己维护一份干净的 sing-box JSON 模板（配合 `sing-box` 原生远程 `.srs` 规则集），只把机场节点段塞进 `outbounds`，是最干净、零隐私泄露的方案。

## 四、一份面向 sing-box 1.11+ 的实战 JSON 配置模板

网上搜到的很多 sing-box 教程还停留在 1.8 甚至 1.6 时代，里面充斥着早已被废弃的 `geoip`/`geosite` 字段、旧版 `outbound: "dns-out"` 写法以及在 `inbounds` 里写 `sniff: true` 的老语法——拿去新版 sing-box 里一跑直接满屏报错。

下面是一份贴合 **sing-box 1.11+ 现代规范** 的精简核心配置模板（使用了新版 `route.rules` 的 `action: "sniff"` 与 `action: "hijack-dns"`、二进制 `.srs` 规则集、以及 Fake-IP + 国内/海外分流 DNS）。哪怕你平时用机场下发的配置，看懂下面这几段结构，以后报错也能一眼看出哪里出问题：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "dns": {
    "servers": [
      {
        "tag": "dns-remote",
        "address": "https://1.1.1.1/dns-query",
        "detour": "Proxy"
      },
      {
        "tag": "dns-direct",
        "address": "https://223.5.5.5/dns-query",
        "detour": "direct"
      },
      {
        "tag": "dns-fakeip",
        "address": "fakeip"
      }
    ],
    "rules": [
      {
        "outbound": "any",
        "server": "dns-direct"
      },
      {
        "rule_set": "geosite-cn",
        "server": "dns-direct"
      },
      {
        "query_type": ["A", "AAAA"],
        "server": "dns-fakeip"
      }
    ],
    "final": "dns-remote",
    "strategy": "ipv4_only",
    "fakeip": {
      "enabled": true,
      "inet4_range": "198.18.0.0/15"
    }
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": ["172.19.0.1/30"],
      "auto_route": true,
      "strict_route": true,
      "stack": "mixed"
    },
    {
      "type": "mixed",
      "tag": "mixed-in",
      "listen": "127.0.0.1",
      "listen_port": 7890
    }
  ],
  "outbounds": [
    {
      "type": "selector",
      "tag": "Proxy",
      "outbounds": ["Auto", "HK-Node-01", "SG-Node-01", "direct"],
      "default": "Auto"
    },
    {
      "type": "selector",
      "tag": "AI-Service",
      "outbounds": ["SG-Node-01", "Proxy"],
      "default": "SG-Node-01"
    },
    {
      "type": "urltest",
      "tag": "Auto",
      "outbounds": ["HK-Node-01", "SG-Node-01"],
      "url": "http://cp.cloudflare.com/generate_204",
      "interval": "10m",
      "tolerance": 50
    },
    {
      "type": "direct",
      "tag": "direct"
    }
  ],
  "route": {
    "auto_detect_interface": true,
    "final": "Proxy",
    "rules": [
      {
        "action": "sniff"
      },
      {
        "protocol": "dns",
        "action": "hijack-dns"
      },
      {
        "ip_is_private": true,
        "outbound": "direct"
      },
      {
        "domain_suffix": ["openai.com", "chatgpt.com", "anthropic.com", "claude.ai", "gemini.google.com"],
        "outbound": "AI-Service"
      },
      {
        "rule_set": ["geosite-cn", "geoip-cn"],
        "outbound": "direct"
      }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "Proxy"
      },
      {
        "tag": "geoip-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geoip/rule-set/geoip-cn.srs",
        "download_detour": "Proxy"
      }
    ]
  }
}
```

拆解这份配置里最关键的 4 个设计点：

1. **`action: "sniff"` 与 `action: "hijack-dns"`（1.11+ 新范式）**：旧版 sing-box 需要单独建一个 `type: "dns"` 的出站，并在每个 inbound 里写 `sniff: true`。从 1.11 开始官方将其统一为路由规则动作（Rule Actions），写法更清晰，也避免了升级到 1.12+ 时触发废弃报错。
2. **`download_detour: "Proxy"`**：国内直连 `raw.githubusercontent.com` 经常抽风或直接被阻断。把远程 `.srs` 规则集的 `download_detour` 指向你的 `Proxy` 策略组，就能保证规则集每次都能顺利更新下来，不会因为拉不到规则导致国内外分流失效。
3. **`strategy: "ipv4_only"`**：在没有完全调通双栈代理的家庭宽带或公司网络上，强制 DNS 优先解析 IPv4 能直接消灭一大半“网页首屏转圈 5 秒才出来”的怪病。
4. **`ip_is_private: true`**：一行替代传统写法里一堆 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`、`127.0.0.0/8`，自动放行所有局域网和内网地址，访问路由器、NAS、公司内网绝不绕路。

## 五、深度避坑：sing-box DNS 架构为什么最容易配出“死循环”？

我帮人远程修 sing-box 配置时，十次里有六次死在 `dns` 区块。sing-box 的 DNS 引擎非常强大，但逻辑极其严谨，不像某些老客户端那样帮你偷偷擦屁股。只要搞懂下面三条底层逻辑，以后再也不会写出“连上就断网”的配置文件：

1. **必须给机场节点域名留一条“纯直连 DNS 逃生通道”**：
   假设你的机场节点地址是域名（例如 `hk01.node-example.com`），而你把所有 DNS 默认都指向了走代理出站（`detour: "Proxy"`）的 `dns-remote`。启动瞬间 sing-box 想连上 `Proxy`，于是去解析 `hk01.node-example.com`；解析请求又试图走 `Proxy` 发出去；但 `Proxy` 还没连上……典型的鸡生蛋死循环！这就是为什么上文模板的 `dns.rules` 第一条必须写 `"outbound": "any", "server": "dns-direct"`——它的意思是“任何出站节点本身需要解析服务器域名时，强制走国内直连 DNS”，从根源切断死循环。
2. **`dns-direct` 千万别再用需要解析的域名套娃**：
   如果你把 `dns-direct` 的地址写成 `https://dns.alidns.com/dns-query`，那 sing-box 还得先解析 `dns.alidns.com` 本身，你必须再配一个 `address_resolver` 指向纯 IP 的 `223.5.5.5`。最省心稳妥的做法是直接用阿里或腾讯的 **IP 形态 DoH**（如 `https://223.5.5.5/dns-query` 或 `https://1.12.12.12/dns-query`），既防运营商明文 DNS 劫持，又零依赖、不需要二次解析。
3. **Fake-IP 遇到国内特殊 App 异常怎么精准放行？**
   和 Clash / 圈 X 一样，国内三大运营商的一键本机登录域名、某些银行 App 和局域网 `.local` 主机名不吃 Fake-IP。在 `dns.rules` 中把这些域名规则排在 `dns-fakeip` 规则**前面**，指向 `dns-direct`，就能只对海外域名启用 Fake-IP，兼顾秒开速度与国内 App 100% 兼容。

## 六、四大平台实操细节与性能调优对照

同样一套 sing-box 内核，落到 Android、iOS、Windows 和 OpenWrt 软路由上，各自有最顺手的调优姿势，直接对照下表避坑：

| 运行平台 | 推荐形态 | 必调参数 / 实用功能 | 高频踩坑与解法 |
| :--- | :--- | :--- | :--- |
| **Android（SFA）** | 官方 SFA APK | 在设置中善用 **分应用代理（Per-App Proxy）**，把银行、支付宝、微信、高德地图、网约车等国内大流量 App 直接排除出隧道 | 华为/小米/OPPO 手机切记在系统电池设置中给 SFA 设为“无限制”并锁定后台，否则锁屏 10 分钟后隧道会被省电策略杀掉 |
| **iOS / iPadOS（SFI）** | App Store 免费版 `sing-box VT` | 在配置中尽量只加载 2–4 个精简 `.srs` 二进制规则集，控制常驻内存低于 30MB；开启系统 VPN 按需连接 | 不要把大型未编译文本规则塞进 SFI；如果机场没给原生 JSON 订阅，别硬扛，直接换 [Shadowrocket](/clients/shadowrocket/) 或 [Stash](/clients/stash/) |
| **Windows 桌面** | **[v2rayN](/clients/v2rayn/)** 调用 sing-box 内核 | 在 v2rayN 中开启“自动更新核心”保持 sing-box 与规则集同步；需要命令行/游戏走代理时开启“开启 Tun”并以管理员权限运行 | 与 Windows Defender 或火绒冲突导致 TUN 创建失败时，将 v2rayN 目录及 `sing-box.exe` 加入杀软白名单 |
| **OpenWrt / 软路由** | 官方内核 + homeproxy / 手写 systemd | 关闭不必要的调试日志（`log.level: "warn"` 或 `"error"`），避免高频写盘把路由器 Flash 写坏或撑爆 `/tmp` 内存盘 | 128MB/256MB 内存老路由器切记只用 `.srs` 规则集，且把 `cache_file.enabled` 指向有余量的存储目录，防止重启反复下载 |

## 七、Linux 服务器与桌面端实战：CLI 校验、systemd 守护与 Dashboard

很多开发者在 Ubuntu / Debian / Arch Linux 上跑 sing-box 当全系统透明代理，下面这套标准工作流直接抄作业就行：

### 1. 安装与核心校验命令（每次改配置必跑）

在 Debian/Ubuntu 上直接用官方脚本或 deb 包安装后，养成一个铁习惯：**每次重启服务之前，先跑 `check` 校验配置**，绝不盲目 `restart` 把自己踢下线：

```bash
# 1. 校验 JSON 语法、字段有效性与废弃警告
sing-box check -c /etc/sing-box/config.json

# 2. 查看当前内核版本（核对是否 1.11+）
sing-box version

# 3. 格式化缩进杂乱的 JSON 文件
sing-box format -w -c /etc/sing-box/config.json
```

如果 `sing-box check` 没有任何报错返回状态码 0，才执行重载。

### 2. systemd 守护进程与日志排错

检查并启动守护进程，同时看实时日志确认 TUN 网卡与 `.srs` 规则集是否都拉取成功：

```bash
sudo systemctl enable --now sing-box
sudo systemctl status sing-box
sudo journalctl -u sing-box -f --lines=50
```

在 `journalctl` 里如果看到 `started` 且没有连续的 `download rule-set failed` 或 `permission denied`，说明核心已经跑稳。如果想在浏览器里像 Clash 一样可视化点选节点、测速和看连接，只需要在 JSON 顶层加上 `experimental.clash_api` 配置段（监听 `127.0.0.1:9090`），然后用浏览器打开本地部署的 **metacubexd** 或 **Yacd** 面板即可无缝操控。

### 3. Linux 终端快速验证代理链路

别只用 `ping google.com` 测连通性（ICMP 往往不走代理或被禁），用 `curl` 直接走混合端口和 TUN 接口分别测试最准确：

```bash
# 测试本地 mixed-in 端口（7890）是否能通海外
curl -I -x http://127.0.0.1:7890 --max-time 5 https://www.google.com

# 测试 TUN 虚拟网卡是否已接管直连命令行流量
curl -s --max-time 5 https://api.ip.sb/geoip
```

如果第二条命令返回的国家和运营商是你选中节点的海外落地信息，同时 `curl -I https://www.baidu.com` 依然秒开且走本地宽带，整套 Linux 分流就彻底打通了。

## 八、sing-box 版本升级避坑指南与常见故障诊断矩阵

玩 sing-box 最大的痛点不是“不会用”，而是**某天手滑点了 App Store 自动更新或 `apt upgrade`，结果原本好好的配置突然启动报错**。这不是软件有 Bug，而是 sing-box 团队为了保持代码洁癖，对废弃配置字段清理得非常果断。

把最近几个大版本（1.8 → 1.10 → 1.11 → 1.12）里最常让人踩雷的废弃字段和新写法做成下面这张**迁移速查表**，以后升级遇到 `unknown field` 或 `deprecated` 报错，照着改 3 分钟就能复活：

| 常见旧版写法（1.8–1.10 时代） | 1.11+ / 1.12+ 现代标准写法 | 改动原因与说明 |
| :--- | :--- | :--- |
| `route.geoip` / `route.geosite` 字段 | 迁移至 `route.rule_set`（加载二进制 `.srs` 文件） | 旧版 `.db` 数据库已彻底移除，`.srs` 内存减半、加载更快 |
| `inbounds` 内写 `"sniff": true` | 删除该字段，改在 `route.rules` 顶部加 `{"action": "sniff"}` | 协议嗅探统一收口到路由动作体系 |
| `outbounds` 中定义 `{"type": "dns", "tag": "dns-out"}` | 删除该出站，在 `route.rules` 中改写 `{"protocol": "dns", "action": "hijack-dns"}` | 特殊功能出站（dns / block）全面被 `route.action` 替代 |
| `outbounds` 中定义 `{"type": "block", "tag": "block"}` | 删除该出站，在 `route.rules` 中改写 `{"action": "reject"}` | 拦截广告/QUIC 直接在路由规则层动作化，配置更干净 |
| `tun` 入站里的 `inet4_address` / `inet6_address` | 合并为统一的 `"address": ["172.19.0.1/30"]` 数组 | 简化双栈配置，避免字段冗余 |
| `experimental.clash_api.store_selected` | 迁移至 `experimental.cache_file`（统一管理选中状态与规则集缓存） | 缓存文件集中管理，避免多处配置冲突 |

提前记住三条保命习惯：
- **关闭高风险生产环境/软路由的自动无感升级**：升级前先去 GitHub Release 扫一眼 `Migration` 段落，看有没有移除你正在用的旧字段。
- **机场原生 sing-box 订阅如果报错，第一时间检查面板是否区分了版本**：不少机场面板已经把 sing-box 订阅拆成了“1.11 及以下”和“1.12+”，选错版本就会报字段错误。
- **看懂日志里的关键词**：sing-box 的报错信息其实写得非常精准，直接对照下面这张故障矩阵秒定位：

| 故障现象 / 日志报错 | 真实成因 | 排查动作 | 根治方案 |
| :--- | :--- | :--- | :--- |
| 导入机场链接报 `invalid character` / `JSON parse error` | 粘贴了 Clash YAML 或 Base64 通用订阅，而非 sing-box JSON | 浏览器直开链接检查开头是不是 `{` 构成的 JSON | 换用机场后台的 sing-box 专用订阅；若机场不提供，改用内置 sing-box 内核的 [v2rayN](/clients/v2rayn/) 或换 Clash 客户端 |
| 升级客户端后启动报 `unknown field` 或 `deprecated ... removed` | sing-box 大版本移除了旧语法（如 `geoip`、`dns-out`、inbound 内 `sniff`） | 命令行执行 `sing-box check -c config.json` 看确切报错行 | 更新机场后台的新版 sing-box 订阅模板，或按上文 1.11+ 模板迁移 `rule_set` 与 `route.action` |
| 启动卡住或日志狂刷 `initialize rule-set ... timeout` | 首次拉取 GitHub 上的 `.srs` 规则集走了直连被阻断 | 检查 `rule_set` 里 `download_detour` 配置与当前直连网络 | 把 `download_detour` 设为可用代理出站，或临时在有网环境预下载 `.srs` 缓存文件 |
| 开启 TUN 后全机断网，日志出现大量循环连接 | 缺少 `auto_detect_interface: true`，代理出站流量被 TUN 自己吸回形成环路 | 检查 `route` 区块配置，Linux 下用 `ip route` 看路由表 | 务必加上 `"auto_detect_interface": true` 并确认 `strict_route: true`；Linux 服务器检查是否与其他 VPN 冲突 |
| 所有海外网站打不开，但国内正常；日志提示 `EOF` / `i/o timeout` | 机场节点入口变更、套餐到期流量耗尽，或本机系统时间偏差 | 核对系统时间 → 刷新远程 Profile → 手机流量交叉测试 | 更新订阅并核查套餐余量；具体按 [机场连接失败排查](/troubleshooting/connection-failed/) 逐项隔离 |
| 微信/淘宝/国内银行 App 变慢或提示异地风控 | `geosite-cn` / `geoip-cn` 规则集未生效，导致国内流量走了 `final: Proxy` | 在 Dashboard 的 Connections 里查国内域名实际走的出站 | 检查 `.srs` 规则集是否下载成功，确认国内规则排在 `final` 之前 |
| 远程订阅更新报 `403` / `404` / `connection reset` | 订阅域名在本地受阻、Token 已重置、或触发频控 | 浏览器直接访问订阅 URL 做隔离测试 | 按 [机场订阅失效排查](/troubleshooting/subscription-failed/) 排查备用域名、UA 或通过备用代理更新 |
| iOS 端 SFI 锁屏或切 5G 后偶尔断流 | 系统回收后台连接，或配置未适配移动网络切换 | 查看 SFI 设置里的“按需连接 / 系统代理”及日志报错 | 保持最新 SFI 版本，减少冗余规则集，弱网环境优先选用 VLESS Reality 或 Hysteria2 节点 |

## 九、sing-box 与 mihomo（Clash Meta）怎么选？一句大实话

很多人看完教程还是会在 [Clash Meta（mihomo）](/clients/clash-meta/) 和 sing-box 之间犹豫。我直接按真实使用场景划线，不搞端水：

- **选 mihomo（Clash Verge Rev / Stash / FlClash）**：如果你追求**开箱即用、几乎所有机场 100% 现成兼容、不想关心版本号升级破坏语法**，选 mihomo 生态准没错。
- **选 sing-box（SFI / SFA / SFM / v2rayN / Linux CLI）**：如果你看重**iOS 官方客户端完全免费开源、极致低内存占用、低配软路由/Linux 服务器常驻、或者手里的主力机场已经提供了高质量原生 sing-box 订阅**，sing-box 用顺手之后会让你彻底爱上它的干净利落。

无论选哪套内核，客户端只是“车”，真正决定你晚高峰 4K 流畅度、AI 解锁稳不稳的还是底层的机场线路和节点质量。如果手里只有一家机场、还没配好备用方案，建议顺手翻一下 [2026 机场排行榜](/airport-ranking/)，按预算配一套主力 + 备用组合（比如百元内年付小包配不限时防身包），再把客户端调顺，日常基本就告别网络焦虑了。

## 十、进阶调优实战：把 sing-box 跑成“零维护”基础设施

如果你打算把 sing-box 长期部署在家里的 Linux 小主机、开发机、OpenWrt 旁路由或者主力手机上，下面这四条工程实践能让你省掉 80% 的日常维护精力：

1. **开启 `cache_file` 缓存选中节点与 `.srs` 规则集**
   默认情况下，每次重启 `sing-box` 服务，所有 `selector` 策略组都会重置回 `default` 节点，而且远程 `.srs` 规则集需要重新向 GitHub 拉取一次。在顶层配置里加上 `experimental.cache_file`，设置 `"enabled": true`、`store_fakeip: true`、`store_rdrc: true` 并指定一个有写权限的路径（例如 `/var/lib/sing-box/cache.db`）。重启服务后，不仅你之前手动选好的新加坡/日本节点会被原样记住，连 `.srs` 规则集也能直接从本地磁盘秒级热启动，断电重启也不怕拉不到规则。
2. **用 `urltest` 的 `tolerance` 与 `interrupt_exist_connections` 防止断流**
   在 `urltest` 自动测速出站中，除了把 `interval` 设成 `10m`、`tolerance` 设成 `50` 防止节点频繁抖动外，**强烈建议把 `interrupt_exist_connections` 保持为 `false`（默认）**。如果设成 `true`，每次后台测速换节点都会粗暴掐断你正在进行的 SSH 会话、大文件下载或语音通话，体验极差。
3. **警惕 `strict_route` 与多网卡/Docker 环境冲突**
   在 Linux 桌面或服务器上开 TUN 时，`strict_route: true` 能有效防止 DNS 和流量从物理网卡旁路泄露，但它会重写系统策略路由表。如果你宿主机上同时跑着 Docker 容器、Tailscale、ZeroTier 或者宿主机本身需要接收外部 SSH 入站连接，遇到 SSH 连不上或容器无法访问外网时，先检查 `route_exclude_address` 有没有排除 Docker 桥接网段（如 `172.17.0.0/16`）和 Tailscale 网段（`100.64.0.0/10`），或者将 `strict_route` 临时改为 `false` 对比测试，往往一改即通。
4. **给客户端建立一条“升级前沙盒验证”习惯**
   Linux 和软路由用户升级 sing-box 二进制之前，别直接覆盖生产环境正在跑的文件：先下载新版本二进制到 `/tmp/sing-box-new`，执行 `/tmp/sing-box-new check -c /etc/sing-box/config.json`。如果输出里出现黄色的 `DEPRECATED` 提示，趁着旧版还能正常上网，按上文的迁移速查表把字段改干净，确认新版 `check` 零警告零报错再替换重启。养成这个 30 秒的习惯，你一辈子都不会因为升级 sing-box 把自己关在门外。

### 附：sing-box 常见协议出站排查速查（Reality / Hysteria2 / TUIC）

很多人迁到 sing-box 就是为了跑 VLESS Reality、Hysteria2 和 TUIC v5 等现代协议。如果导入机场的原生 sing-box 订阅后，发现某类协议全红而另一类正常，可以对照下面这张协议级排错表快速定位：

| 协议类型 | 底层传输 | 在 sing-box 中的典型报错 / 症状 | 最快排查与处理思路 |
| :--- | :--- | :--- | :--- |
| **VLESS + Reality** | TCP + TLS 伪装 | `reality: invalid short_id` 或 `TLS handshake timeout` | 核对机场订阅里的 `public_key`、`short_id` 和 `server_name` 是否完整；确保本机系统时间误差在 30 秒内；若公司网做 HTTPS 审计可能干扰 Reality 握手 |
| **Hysteria2** | UDP / QUIC | 手机 5G 秒开，但公司 Wi-Fi 或某些地区宽带全红超时 | 公司防火墙和部分国内运营商对 UDP 做了严格限速（QoS）或直接阻断；检查 `up_mbps` / `down_mbps` 带宽声明是否写得离谱，公司网下直接切回 TCP 443 协议节点 |
| **TUIC v5** | UDP / QUIC | 能连上但频繁断流、偶发 `congestion` 日志 | 确认 `congestion_control` 为 `bbr`，`udp_relay_mode` 为 `native` 或 `quic`；若本地宽带 UDP 丢包严重，同样优先改用 VLESS Reality 或 Trojan |
| **Shadowsocks / SS-2022** | TCP / UDP | `EOF` 或连接秒断 | 检查加密方式（`2022-blake3-aes-128-gcm` 等）和密码长度是否与服务端完全匹配；老版转换工具经常把 SS-2022 误转错 |

把协议特性、DNS 防环路、SRS 二进制规则集和升级前 `check` 这四块吃透之后，sing-box 在你手里就不再是“动不动就报错的极客玩具”，而是一套比任何商业客户端都更轻、更透明、跨平台完全一致的长期代理基础设施。

### 上线前 60 秒自检清单

配完 sing-box 后，花一分钟对照下面 6 项核验，全部打勾就可以放心当主力跑：

1. 命令行或客户端校验零报错，配置文件严格贴合当前内核版本（1.11+ 已全面使用 `route.rule_set` 与 `route.action`）。
2. `dns.rules` 首条已包含 `outbound: any → dns-direct`，彻底杜绝机场节点域名解析死循环，且直连 DNS 使用纯 IP 形态 DoH（如 `https://223.5.5.5/dns-query`）。
3. `route.rule_set` 的远程 `.srs` 规则集已正确设置 `download_detour`，并开启 `experimental.cache_file` 实现断电或重启秒级热加载。
4. `route.auto_detect_interface` 已设为 `true`，且局域网私有地址（`ip_is_private: true`）与 Docker/Tailscale 网段已做排除放行。
5. 实测国内网站（百度/微信/淘宝）直连秒开、海外站点走主代理、ChatGPT/Claude 稳定命中非香港 AI 出站组。
6. 刚需设备已备好第二家备用机场订阅（可参考 [2026 机场排行榜](/airport-ranking/) 选配主力与冷备组合），遇到单家维护 3 秒无缝切换。



