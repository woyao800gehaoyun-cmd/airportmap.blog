---
title: "Stash 使用教程：iOS 与 macOS 苹果全家桶 Clash 订阅、覆写与 iCloud 同步指南"
seoTitle: "Stash机场教程：苹果iOS/Mac端Clash订阅导入与iCloud同步｜机场地图"
description: "详解苹果生态买断制代理客户端 Stash（支持 iPhone、iPad、Mac、Apple TV）的 Clash 订阅导入、规则分流、覆写模块（Overrides）与 iCloud 跨设备同步配置。"
slug: "clients/stash"
permalink: "/clients/stash/"
category: "clients"
categoryLabel: "客户端教程"
pageType: "tutorial"
primaryKeyword: "Stash机场"
secondaryKeywords: ["Stash教程", "Stash订阅导入", "iOS Clash客户端", "Mac Stash配置"]
directAnswer: "Stash 是苹果生态（iOS、iPadOS、macOS、tvOS）中对 Clash 与 Clash Meta（mihomo）语法兼容度最高的原生客户端。只需在软件内直接粘贴机场提供的 Clash 订阅链接即可无缝复用策略组与分流规则，完整支持 VLESS Reality、Hysteria2 等现代协议，并可通过 iCloud 将配置自动同步到所有苹果设备。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: false
popular: true
platform: "iOS / macOS"
tags: ["Stash", "iOS机场", "Mac机场", "Clash订阅", "iCloud同步"]
relatedPaths:
  - "/clients/ios/"
  - "/clients/mac/"
  - "/clients/clash-verge/"
  - "/clients/clash-meta/"
  - "/clients/shadowrocket/"
  - "/tutorials/subscription-import/"
references:
  - "Stash 官方文档中心：https://stash.wiki/"
  - "Stash 覆写（Overrides）语法文档：https://stash.wiki/features/override"
faqs:
  - question: "Stash 和 Shadowrocket（小火箭）在 iOS 上怎么选？"
    answer: "如果你电脑端用的是 Clash Verge Rev，习惯机场现成的 Clash 策略组和分流规则，选 Stash 会非常顺手，导入 Clash 订阅后几乎零配置即可获得和电脑完全一致的分流体验；如果你只看重最低价格、偏好列表式选节点，Shadowrocket 性价比更高。"
  - question: "买了 iOS 版的 Stash，Mac 版需要单独再买一次吗？"
    answer: "需要分开购买。Stash for iOS（含 iPadOS / tvOS）在非国区 App Store 买断（约 3.99 美元），而 Stash for macOS 是独立授权（支持官网许可证或特定渠道购买）。如果 Mac 上不想额外花钱，完全可以 Mac 用免费开源的 Clash Verge Rev，iPhone 用 Stash，两边共用同一份机场 Clash 订阅。"
  - question: "Stash 支持机场的 VLESS Reality、Hysteria2 和 TUIC 协议吗？"
    answer: "支持。Stash 持续跟进 mihomo（Clash.Meta）协议标准，目前完整支持 Shadowsocks、Trojan、VMess、VLESS（含 Reality 与 XTLS-Vision）、Hysteria2、TUIC 与 WireGuard，绝大多数现代机场的 Clash Meta 订阅均可直接导入使用。"
  - question: "Stash 里的“覆写（Override）”有什么用？"
    answer: "机场托管的 Clash 订阅每次更新都会覆盖本地文件，如果你直接修改订阅内容，下次更新就会丢失。Stash 的“覆写”功能可以在不改动机场原始订阅的前提下，像贴膜一样动态叠加你自己的分流规则、DNS 优化、去广告模块或测速参数。"
  - question: "Stash 开启 iCloud 同步后，Apple TV 和 iPad 没同步过来或者配置互相覆盖怎么办？"
    answer: "首先确认所有设备登录的是同一个系统 iCloud 账号（注意不是 App Store 账号），并且 iOS/macOS 设置里开启了 iCloud Drive 及 Stash 的云盘权限。首次开启时建议只在一台主力机上调好配置，等 1–2 分钟同步到云端后，再去其他设备打开 iCloud 同步，避免空配置把旧配置冲掉。"
  - question: "在 macOS 上用 Stash，开了增强模式（TUN）后本地 Docker 或局域网 SSH 连不上怎么排查？"
    answer: "检查配置文件或覆写中的 `tun` 排除网段，确保 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`、`127.0.0.0/8` 以及 Docker 桥接网段没有被接管；同时在 `dns.fake-ip-filter` 中放行 `*.local` 与公司内网后缀，防止局域网主机名被解析成 Fake-IP。"
howToSteps:
  - name: "通过非国区 App Store 获取正版 Stash"
    text: "在美区/港区等外区 App Store 搜索 Stash（开发者为 Stash Labs）并买断下载；Mac 用户可从官方渠道下载安装 Stash for macOS。"
  - name: "直接导入机场的 Clash / Clash Meta 订阅"
    text: "打开 Stash，在首页点击配置文件卡片 → 选择“从 URL 下载”，粘贴机场后台提供的 Clash（或 Clash Meta）订阅链接并命名保存。"
  - name: "确认出站模式为“规则模式”并测速"
    text: "在首页将出站模式保持为“规则模式（Rule）”，进入策略组页面点击右上角闪电图标对节点测速，挑选延迟低且稳定的节点。"
  - name: "启动连接并授权系统 VPN 配置"
    text: "点击首页“启动”按钮，首次运行同意系统添加 VPN 配置文件并通过 Face ID / 密码验证，观察首页实时流量图与延迟曲线。"
  - name: "配置覆写（Override）叠加自定义规则与 DNS"
    text: "在“覆写”菜单中添加轻量 YAML 覆写文件，用于固定 AI 分流、优化 DNS 与排除局域网网段，避免订阅更新时冲掉个人修改。"
  - name: "开启 iCloud 同步打通苹果全家桶"
    text: "在设置中启用 iCloud 同步，将配置文件与覆写模块自动同步到 iPhone、iPad、Apple TV 与 Mac，并按设备开启按需连接。"
order: 14
---

如果你同时用着 Windows 或 Mac 电脑，手里又拿着 iPhone、iPad 甚至客厅摆着一台 Apple TV，折腾代理软件时最烦的一件事就是**规则体系割裂**：电脑上用 [Clash Verge Rev](/clients/clash-verge/) 已经把机场现成的 Clash 策略组用得滚瓜烂熟，结果切到 iPhone 上换了小火箭或圈 X，又得重新学一套 `.conf` 语法、重新折腾分流规则、重新给 AI 和流媒体建分组。

**Stash** 就是奔着终结这种割裂感来的。它在苹果全生态（iOS、iPadOS、tvOS、macOS）里做到了对 **Clash / mihomo（Clash Meta）YAML 配置原生级兼容**，同时界面完全遵循苹果原生设计语言——实时速率曲线、活跃连接列表、内存监控、策略组卡片都干净克制，没有多余的视觉噪音。更重要的是，它把机场用户最头疼的“一更新订阅就把本地自定义规则覆盖掉”的问题，用一套极其优雅的 **覆写（Override）** 机制彻底解决了。

我日常在 iPhone 和 Apple TV 上长期拿 Stash 当主力，帮不少苹果全家桶用户从零迁移过配置。这篇教程不吹不黑，把 Stash 的定位取舍、Clash 订阅导入、覆写（Override）实战写法、Tile 磁贴与规则集调优、iCloud 多端同步，以及 macOS 增强模式和常见故障排查一次性讲清楚。

## 一、先算清楚账：Stash 值不值得买？和苹果其他客户端怎么选？

买断制软件最怕花完钱发现买重了。先看清 Stash 在苹果生态里的真实定位，再决定掏不掏钱：

| 对比维度 | Stash | [Shadowrocket](/clients/shadowrocket/) | [Quantumult X](/clients/quantumult-x/) | [sing-box（SFI）](/clients/sing-box/) |
| :--- | :--- | :--- | :--- | :--- |
| 价格与授权 | iOS/iPadOS/tvOS 约 \$3.99 买断；**macOS 需单独购买** | iOS/iPadOS/tvOS 约 \$2.99 买断 | iOS/iPadOS 约 \$7.99 买断 | **全平台免费开源** |
| 原生兼容 Clash YAML | **原生 100% 兼容（含 mihomo 新特性）** | 仅提取节点，不保留策略组 | 需专用订阅或解析器转换 | 不兼容，仅认 sing-box JSON |
| 现代协议覆盖度 | VLESS Reality / Hysteria2 / TUIC / WireGuard 齐全 | 齐全，跟进速度极快 | 偏重传统协议，Hy2 等受限 | 协议标准制定者之一 |
| 二次定制能力 | **YAML 覆写（Override）** + MITM + Tile 磁贴 | `.conf` 配置 + `.sgmodule` 模块 | Rewrite 重写与脚本生态最强 | 极简，专注内核与 SRS |
| 多端同步体验 | **iCloud 原生同步配置与覆写，Apple TV 极顺手** | 局域网扫码 / iCloud 同步 | iCloud Drive 同步配置 | iCloud 同步 JSON Profile |
| 上手门槛 | **极低（有 Clash 订阅即开即用）** | 低 | 中高 | 中（需机场提供 JSON 订阅） |

给三条不拐弯抹角的选购建议：

1. **如果你电脑端是 Clash Verge Rev / Clash Meta 用户，iPhone 首选 Stash**：直接把机场的 Clash 订阅链接贴进 Stash，电脑上的几十个策略组（节点选择、自动测速、流媒体、ChatGPT、国内直连）原封不动出现在手机上，零学习成本。
2. **Mac 上不必急着单独买 Stash for macOS**：Mac 版 Stash 做得确实精致，菜单栏交互比开源软件更像原生系统组件，但它是独立付费授权。如果预算想花在刀刃上，完全可以 **Mac 用免费的 [Clash Verge Rev](/clients/clash-verge/)，iPhone / iPad / Apple TV 用买断的 Stash**，两边吃同一份机场 Clash 订阅，省下的钱够在 [2026 机场排行榜](/airport-ranking/) 里买大半年的主力套餐（比如第一名 [光年梯](/reviews/guangnianti/) 89 元/年的限时年付小包，或者第二名 [极连云](/reviews/jilianyun/) 96 元/年的小包）。
3. **如果你已经买了小火箭且用得很顺手**：没必要为了“换个好看的界面”重复买 Stash，除非你明确想要原生 Clash 策略组和 Override 覆写机制。

## 二、5 分钟跑通：Clash / Clash Meta 订阅导入与核心设置

### 1. 正版核验与下载提醒

和所有 iOS 代理客户端一样，国区 App Store 搜不到 Stash。操作红线依然是那句话：**只在 App Store 商店右上角切换外区 Apple ID（美区/港区等），绝对不要在手机“设置”顶部的 iCloud 里登录他人的共享账号**。在商店里搜索 `Stash`，认准开发者 **Stash Labs**，买断下载后立刻把 App Store 切回你自己的国区账号。

### 2. 导入机场 Clash 订阅的正确姿势

不论你使用的是 [光年梯](/reviews/guangnianti/)、[极连云](/reviews/jilianyun/)、[快狸](/reviews/kuaili/)、[速界](/reviews/sujie/)、[边缘节点](/reviews/bianyuan-jiedian/) 还是 [可信云](/reviews/kexinyun/)（或你手里现有的其他机场），进入机场官网用户面板后，优先寻找 **Clash Meta / mihomo 订阅** 或 **Clash 订阅**（具体以各家面板实际下发格式为准，格式区分见 [订阅导入指南](/tutorials/subscription-import/)）：

1. 在机场后台点击 **复制 Clash 订阅链接**（如果后台提供了“一键导入 Stash”按钮，直接用 Safari 点它会自动唤起 Stash 并拉取）。
2. 手动导入时，打开 Stash，点击首页顶部的配置文件卡片（刚装好时默认是 `default`）。
3. 点右上角 **+** 号 → 选择 **从 URL 下载**。
4. 粘贴机场的 Clash 订阅链接，填一个好辨认的名称（例如 `主力-Clash`），点击下载。
5. 如果提示下载成功，回到配置文件列表，点击刚下好的那份配置使其处于**选中生效状态**。

### 3. 启动前顺手改好 5 个基础开关

回到首页，在点“启动”之前，顺手核对下面 5 个地方，能省掉后面一大堆莫名其妙的排错：

| 设置项 | 所在位置 | 推荐值 | 原因说明 |
| :--- | :--- | :--- | :--- |
| 出站模式 | 首页中部 | **规则模式（Rule）** | 国内直连、海外走策略组；切忌日常挂在“全局模式” |
| 自动更新订阅 | 配置文件 → 点 `i` 详情 | **24 小时（每天一次）** | 机场调整中转入口 IP 后自动拉取最新节点，不会突然全红 |
| 延迟测速 URL | 设置 → 测速 URL | `http://cp.cloudflare.com/generate_204` | 比默认地址更稳，不易被某些出口 IP 弹验证或超时 |
| 按需连接 | 设置 → 按需连接 | **开启** | 解决锁屏唤醒、电梯切 5G 后假在线断流的核心开关 |
| IPv6 开关 | 配置文件 / 覆写 | **按本地宽带测试关闭或开启** | 遇到网页首屏卡 3 秒才出图，优先把 `ipv6: false` 写进覆写 |

随后点进 **策略组** 页面，点右上角闪电图标执行全量测速。Stash 默认跑的是真实 HTTP 204 URL Test（不是假 TCP Ping），测出来的延迟数字非常靠谱。选好主节点和 AI/流媒体分组节点，返回首页点 **启动**，首次运行同意添加系统 VPN 配置并验证 Face ID 即可上线。

## 三、Stash 的王牌功能：覆写（Override）实战指南

用过 Clash 的人都吃过一个亏：好不容易在本地把配置文件里的 DNS 改顺了、把 ChatGPT 分流加上了、把公司内网域名设为直连了，结果第二天订阅自动更新，机场下发的新 YAML 文件直接把你辛苦改的内容冲得一干二净。

Stash 的 **覆写（Override，`.stoverride`）** 就像给机场原始订阅贴了一层无损保护膜：**原始订阅随便每天自动更新，Stash 在加载配置进内核的瞬间，会把你启用的所有覆写规则动态合并进去**。你再也不用怕更新订阅丢失自定义配置，也不用把机场订阅链接交给不放心的第三方在线订阅转换网站。

### 1. 一份拿来就能用的实用基础覆写模板

下面这份覆写模板涵盖了日常最刚需的四件事：**修正国内/海外 DNS 防泄露、给 AI 服务强制追加分流规则、排除局域网和运营商一键登录域名、以及屏蔽部分常见追踪器**。你可以在 Stash 的“覆写 → 新增 → 新建空白覆写”里直接粘贴保存（注意把策略组名称改成你机场实际存在的名称，比如 `PROXY` 或 `节点选择`）：

```yaml
name: 日常优化与AI分流覆写
desc: 优化国内DNS解析、排除局域网Fake-IP、补全AI与私有域名分流

ipv6: false

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-filter:
    - "+.lan"
    - "+.local"
    - "localhost.ptlogin2.qq.com"
    - "+.cmpassport.com"
    - "id6.me"
    - "time.*.com"
    - "ntp.*.com"
    - "+.msftconnecttest.com"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query

rules:
  # 私有局域网与公司内网强制直连（插入到机场原始规则最前面）
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  # 补全常用 AI 域名分流（请将 AI-Node 替换为机场现有的非香港策略组名）
  - DOMAIN-SUFFIX,openai.com,AI-Node
  - DOMAIN-SUFFIX,chatgpt.com,AI-Node
  - DOMAIN-SUFFIX,anthropic.com,AI-Node
  - DOMAIN-SUFFIX,claude.ai,AI-Node
  - DOMAIN-SUFFIX,gemini.google.com,AI-Node
```

### 2. 写覆写必须懂的 3 条合并机制

很多人写完覆写发现没生效，往往是没搞清 Stash 合并 YAML 的规则：

1. **普通标量与字典字段（如 `ipv6`、`dns`）是“覆盖/合并”**：覆写里写了 `ipv6: false`，就会直接盖掉机场原配置里的 `ipv6: true`。
2. **`rules` 列表默认是“前置插入（Prepend）”**：你在覆写里写的 `rules` 会被自动插到机场原始规则的最顶部！因为代理规则是自上而下匹配的，这意味着你写的任何自定义直连或指定节点规则，**优先级天生高于机场默认规则**，绝不会被机场自带的规则截胡。
3. **策略组名称必须严格一致**：如果覆写里写了 `DOMAIN-SUFFIX,chatgpt.com,AI-Node`，但你的机场订阅里并没有叫 `AI-Node` 的策略组（机场叫它 `OpenAI` 或 `ChatGPT`），Stash 加载配置时会直接报找不到目标策略组。动手前先去首页“策略组”页看一眼确切名字，或者干脆在覆写里用 `proxy-groups` 自己建一个按正则筛选日/新/美节点的 `AI-Node` 策略组。

### 3. 多机场融合覆写：一份配置里同时接主力 + 备用

Stash 原生支持 mihomo 的 **`proxy-providers`（代理集合）** 语法。如果你不想每次主力机场维护时都去“配置文件”页切来切去，可以写一份主配置，用 `proxy-providers` 同时拉取两家机场的订阅（比如主力月付 + 备用不限时按量包，参考 [机场排行榜](/airport-ranking/) 的双梯组合思路），再在策略组里并排展示，一键切换、无缝兜底。

写 `proxy-providers` 时有四个参数决定了手机省不省电、会不会被机场风控：

| 参数项 | 推荐值 | 避坑说明 |
| :--- | :--- | :--- |
| `interval`（订阅更新间隔） | `86400`（24 小时） | 不要设成 600 秒或 1800 秒，高频拉取订阅极易触发机场面板 `HTTP 429` 限流封禁 |
| `health-check.interval` | `600`–`1200`（10–20 分钟） | 手机端测速太勤会导致网卡无法进入深度休眠，电池掉得飞快 |
| `health-check.lazy` | `true` | **必开！** 只有在你真正使用该策略组时才触发测速，待机锁屏时零消耗 |
| `exclude-filter` | `剩余\|到期\|官网\|套餐\|重置` | 自动剔除机场面板塞进来的到期提示假节点，策略组列表干净清爽 |

### 4. 规则集（`rule-providers`）与开发者分流技巧

很多程序员和重度海外服务用户不仅需要分流流媒体和 AI，还需要把 GitHub、Docker Hub、Homebrew、npm、PyPI、Cursor、VS Code 插件市场精准分流到低延迟高带宽节点，同时保证国内镜像源和公司 GitLab 走直连。

Stash 完整支持 Clash / mihomo 的 `rule-providers`，但写规则集覆写时必须分清三种 `behavior` 类型，写错类型会导致整份规则集静默失效：

- **`domain`**：文件里只包含纯域名匹配规则（如 `+.github.com`、`openai.com`），匹配速度最快、内存占用最低，最推荐在 iPhone 上使用。
- **`ipcidr`**：文件里只包含纯 IP 网段（如 `149.154.160.0/20`），用来兜底 Telegram、Discord 语音或直连国内 IP。
- **`classical`**：传统混合格式，每行带前缀（如 `DOMAIN-SUFFIX,github.com`、`IP-CIDR,1.1.1.1/32`），兼容性最好但解析开销略大于前两者。

实操中有一个很常见的坑：给 `rule-providers` 填了 GitHub Raw 链接，结果首次加载时因为还没连上代理，规则集自己下不下来，导致配置启动卡死。解决方法很简单——先用机场原始订阅正常启动隧道，或者把远程规则集的 `interval` 设成 `86400` 并开启本地缓存，首次拉取成功后 Stash 会把规则缓存到本地，以后重启秒级生效，不再受外部网络波动影响。

### 5. 家里有软路由或公司有内网 VPN 时，怎么配 Stash 不套娃？

很多苹果用户家里客厅放着一台跑 OpenWrt 软路由的设备，进了家门 Wi-Fi 本身就已经能科学上网；或者在公司必须连企业 VPN 才能进内网。如果在这些 Wi-Fi 下还让 Stash 开着全套隧道，不仅白白多一层加解密耗电、拉高延迟，还经常出现路由冲突。

Stash 的 **按需连接规则** 可以彻底做到无感自动化：

1. 打开 Stash 的 **设置 → 按需连接**，确保主开关已开启。
2. 在 **Wi-Fi 排除列表（或按需规则）** 中，填入你家软路由 Wi-Fi 的 SSID 名称（例如 `Home_Router_5G`）和公司内网 Wi-Fi 的 SSID，动作设为 **断开（Disconnect）**。
3. 蜂窝移动数据（4G/5G）和其他公共 Wi-Fi 保持 **连接（Connect）**。

配完之后的效果极其丝滑：下班推开家门，iPhone 自动连上家里 Wi-Fi，Stash 在 1 秒内静默断开，流量交给软路由接管；早上出门走进电梯，Wi-Fi 断开切回 5G，Stash 在后台自动拉起隧道，微信、Telegram、Slack 全程无感过渡，连一次手动开关都不用按。

## 四、Tile 磁贴、MITM 与实时监控：把 Stash 的可视化用透

Stash 的 UI 之所以口碑好，不只是长得好看，而是把排错信息做得极其直白：

### 1. 首页“连接”与“请求”视图：3 秒定位分流故障

遇到“为什么打开淘宝突然很慢”或“为什么 Claude 提示地区不支持”，点进底部 **连接（Connections）** 或 **请求（Requests）** 标签页：

- 顶部搜索框输入域名关键字（比如 `claude` 或 `taobao`）。
- 点开对应连接，一眼就能看到四项关键情报：**命中的具体规则**、**实际走出的代理节点**、**上下行实时流量**、**目标 IP 与解析耗时**。
- 如果发现 `claude.ai` 走到了香港节点，立刻就能确认是分流规则漏了或者策略组选错了香港；如果发现国内某 App 命中了 `MATCH` 走了海外代理，顺手把它的域名加进你的日常覆写里设成 `DIRECT`，一劳永逸。

### 2. Tile（磁贴）小组件：首页一眼看清落地 IP 与流媒体解锁

Stash 允许通过覆写挂载轻量 JavaScript 脚本生成首页 **Tile 磁贴**，常见实用磁贴包括：
- **当前出口 IP 与归属地查询**：不用专门开浏览器查 `ip.sb`，点一下首页磁贴就能看到当前节点的落地国家、ASN 运营商和是否原生 IP。
- **流媒体 / AI 可用性检测**：一键检测当前节点是否支持 Netflix 非自制剧、Disney+、YouTube Premium 和 ChatGPT。
- **套餐剩余流量与到期时间面板**：直观展示距离下次重置还有多少天、剩多少 GB（避免误选高倍率节点把流量悄悄刷干，计费逻辑见 [流量和套餐计费](/tutorials/traffic-billing/)）。

### 3. MITM 与内存控制：千万别贪多

Stash 同样支持 HTTP 重写和 MITM 解密，但还是那句忠告：**iOS 的 Network Extension 只有约 50MB 内存红线**。虽然 Stash 的底层内存管理在同类里属于优等生，但如果你同时加载了 8 个大型远程规则集（`rule-providers`）、20 万行全量去广告列表，再开着十几个 MITM 覆写，一样会被系统强杀掉线。

实用标准：
- 首页内存指示条日常控制在 **20MB–35MB** 之间最健康。
- 如果看到内存常年顶在 42MB 以上，优先删掉冗余的超大 `rule-providers` 和不常用的去广告覆写。
- 涉及网银、支付宝、微信支付的域名，绝对不要纳入 MITM 解密名单。

## 五、苹果全家桶实战：iCloud 同步、Apple TV 与 macOS 增强模式

### 1. iCloud 同步正确开启顺序（避免空配置反向覆盖）

Stash 的 iCloud 同步用起来很爽，但首次开启如果不注意顺序，可能会把刚调好的配置冲成空白：

1. 先在你的主力 **iPhone** 上把机场订阅、覆写模块、DNS 设置全部调试通畅。
2. 在 iPhone 的 Stash 设置中打开 **iCloud 同步**，等待 1–2 分钟让配置文件上传到你的系统 iCloud Drive。
3. 再依次打开 **iPad**、**Apple TV** 或 **Mac** 上的 Stash，确认它们登录了同一个系统 iCloud 账号，打开 iCloud 同步，配置和覆写就会自动拉取下来，无需在电视遥控器上苦哈哈地手输几十位长的订阅 URL。

### 2. Apple TV（tvOS）上跑 Stash 的注意事项

买了 iOS 版 Stash 后，同个外区 Apple ID 在 Apple TV 的 App Store 里可以**免费下载 tvOS 版 Stash**。客厅大屏观影时记住两点：
- **给 Apple TV 单独建一套极简覆写或策略组**：电视上不需要去广告重写，只需要把 Netflix、Disney+、YouTube、HBO Max 分别指向对应的解锁节点，国内爱奇艺/B 站直连。
- **插网线优先于连 Wi-Fi**：Apple TV 接千兆网线跑 4K HDR 60fps 视频流时，配合现代协议节点（如 VLESS Reality / Hysteria2）几乎零缓冲。

### 3. macOS 版 Stash 的增强模式（TUN）与开发避坑

如果你单独购买了 Stash for macOS，电脑端最核心的能力是 **系统代理 + 增强模式（虚拟网卡 TUN）**。开启增强模式后，不仅 Safari/Chrome 能走代理，连终端里的 `git`、`curl`、`brew`、`pip`、`npm`、`docker pull` 都能自动按分流规则接管，不用每次手动敲 `export https_proxy=...`。

但在 Mac 上做开发时，有三个坑提前避开：
- **Docker Desktop / Colima 冲突**：确保 `tun` 排除网段包含 `172.16.0.0/12` 和 `192.168.0.0/16`，否则容器内网桥接容易断连。
- **公司 VPN（WireGuard / OpenVPN / Cisco AnyConnect）共存**：不要同时开两个接管全系统路由的 TUN 网卡，容易把 macOS 的默认路由表（`netstat -rn`）搞乱导致彻底断网。连公司内网时先暂时关闭 Stash 的增强模式，或改用纯 HTTP 系统代理模式。
- **浏览器自带 DoH 冲突**：如果 Chrome 开启了“使用安全 DNS”，会绕过 Stash 的 Fake-IP 分流导致部分外网打不开，建议在 Chrome 设置里关闭“使用安全 DNS”。

3. **macOS 增强模式排错命令**：如果在 Mac 上开启增强模式后遇到某些内网域名打不开或 DNS 异常，可以在终端跑三条最实用的检查命令：用 `scutil --dns` 查看当前系统 DNS 解析器是否已正确指向 Stash 的虚拟 DNS；用 `netstat -rn | head -n 30` 检查默认路由和私有网段路由有没有被异常劫持；用 `dig +short chatgpt.com` 看返回的究竟是 `198.18.x.x`（Fake-IP 生效）还是被本地污染的假 IP。养成用命令行三秒验明正身的习惯，比反复重启 Mac 效率高十倍。

## 六、Stash 常见故障精确诊断矩阵

下面整理了 Stash 在 iOS、tvOS 和 macOS 上最常遇到的 8 类故障，直接按现象定位：

| 故障现象 | 真实成因 | 排查动作 | 根治方案 |
| :--- | :--- | :--- | :--- |
| 粘贴订阅 URL 后提示“无法解析 YAML”或 `unsupported proxy type` | 误贴了 V2Ray Base64 通用订阅；或机场订阅格式有语法错误 | 把订阅链接贴到浏览器打开，看开头是不是 `proxies:` 开头的 YAML 文本 | 回机场后台复制 **Clash / Clash Meta 订阅**；若下载本身报 403/404/超时，按 [订阅失效排查](/troubleshooting/subscription-failed/) 处理 |
| 覆写（Override）开启后，点启动直接报错“找不到策略组” | 覆写 `rules` 里引用了机场原始配置里不存在的策略组名称 | 核对覆写里每条规则末尾的策略名与首页“策略组”页实际名称 | 将覆写里的策略名改为与机场一致，或在覆写里同步用 `proxy-groups` 定义该组 |
| 节点全部超时（Timeout），昨晚还好好的 | 套餐到期/流量归零；机场更换入口 IP 未更新订阅；或系统时间偏差 | 登机场后台查流量余额 → 在 Stash 配置文件页手动下拉更新订阅 | 确认套餐正常并刷新订阅；若跨设备/手机流量交叉测试也全红，查机场公告或切备用订阅 |
| 切 Wi-Fi / 5G 或锁屏半小时后假在线，必须重开开关 | 未开启按需连接，或 iOS 后台回收了旧 TCP 连接 | 打开“设置 → 按需连接”检查状态 | 开启按需连接；弱网环境下优先选择抗丢包更好的协议节点 |
| 内存条飙升到 45MB+，顶部 VPN 图标频繁掉线 | 挂载了过多超大远程 `rule-providers` 或大型去广告重写覆写 | 看首页内存占用与已启用的覆写列表 | 精简掉不必要的巨型广告规则集，将内存压回 35MB 以下 |
| 开着 Stash 后国内 App 一键登录转圈、微信发图慢 | Fake-IP 拦截了运营商认证域名，或出站模式误切成了“全局” | 确认首页出站模式为“规则模式”；在“请求”页搜失败域名 | 在覆写的 `dns.fake-ip-filter` 中加入 `+.cmpassport.com`、`id6.me` 等直连排除项 |
| macOS 开启增强模式后，局域网 NAS 或 SSH 连不上 | 私有网段被虚拟网卡劫持或主机名被解析成了 `198.18.x.x` | 终端运行 `ping nas.local` 看解析出来的 IP 是不是 `198.18.*` | 在覆写 `fake-ip-filter` 加入 `+.local`、`+.lan`，并在规则顶部加私有 IP-CIDR 直连 |
| iCloud 同步后多台设备配置没对齐或旧配置复活 | 设备登录了不同 iCloud 账号，或某台设备离线修改后产生冲突 | 检查所有设备的系统 iCloud 账号与 iCloud Drive 权限 | 在主力机导出备份，其他设备先关同步再重开拉取最新云端版本 |

如果遇到更底层的本地路由异常或宽带拦截，可以接着翻 [机场连接失败排查](/troubleshooting/connection-failed/) 与 [故障排查总览](/troubleshooting/)。

## 七、60 秒收尾自检清单

把 Stash 配好后，最后花一分钟核对下面 6 项，基本就能进入“装完彻底忘掉它”的省心状态：

1. 配置文件使用的是机场的 **Clash / Clash Meta 订阅**，并已设置每天自动更新。
2. 首页出站模式为 **规则模式（Rule）**，且 AI、流媒体与默认代理策略组都选定了真实延迟正常的节点。
3. 至少配好一份轻量 **基础覆写（Override）**，搞定国内 DoH/公共 DNS、Fake-IP 排除项与自定义分流，以后订阅更新再也不丢配置。
4. iOS 端已开启 **按需连接**，内存常驻控制在 35MB 以内。
5. 多设备苹果用户已按“先主力机上传、再其他设备拉取”的顺序开启 **iCloud 同步**。
6. 刚需用户手头至少准备了第二家机场作为冷备（比如在 [2026 机场排行榜](/airport-ranking/) 中挑一家年付小包或不限时流量包），主力维护时 3 秒无缝切换。

## 八、进阶实测经验：不同网络与场景下的 Stash 调优备忘

把 Stash 当主力用满一年后，有四条踩出来的经验特别值得记在手边，能帮你避开很多隐性体验降级：

1. **为什么有些机场的 Clash 订阅导入 Stash 后，策略组里的“自动选择”会频繁跳 IP 触发 AI 风控？**
   不少机场默认的 `url-test` 策略组把 `interval` 设得很短（甚至 180 秒），而且没配 `tolerance` 容差。在晚高峰延迟轻微波动时，节点 A 和节点 B 每隔几分钟轮换一次。如果你正在网页端挂着 ChatGPT、Claude 或银行后台，频繁换出口 IP 极易触发安全验证。用一份覆写把 AI 和办公专用策略组的类型锁死为 `select`（手动指定）或 `fallback`（仅在当前节点彻底超时才切换），同时把日常 `url-test` 的 `tolerance` 调到 `50` 以上，体感会稳得多。
2. **机场多节点怎么一眼区分高倍率和 1x 节点？**
   在 Stash 的策略组列表里，节点名称旁会原样保留机场标注的倍率前缀或后缀（如 `2x`、`3x`、`0.5x`）。如果你买了 100G–250G 月付档（比如 [快狸](/reviews/kuaili/) 35 元/250G、[速界](/reviews/sujie/) 25 元/130G 或 [可信云](/reviews/kexinyun/) 25 元/150G），千万别把自动测速组绑定在全量节点上，否则哪天一个低延迟的 `3x` 专线节点抢了第一，你刷一晚上 4K YouTube 流量瞬间蒸发。正确姿势是在 `proxy-providers` 或策略组 `filter` 里把高倍率节点单独拆出一个“影音/重度专线”手动组，日常自动组用正则排除高倍率节点。
3. **蜂窝网络下 Hysteria2 / TUIC 节点表现反而比 TCP 节点好？**
   没错。地铁、高铁和信号两格的 4G/5G 弱网环境下，传统基于 TCP 的协议一旦丢包就会触发拥塞退避，网页卡成死图；而基于 UDP/QUIC 的 Hysteria2 与 TUIC 在丢包重传和连接迁移上天然占优。Stash 原生支持这两种协议，如果你的主力机场面板提供了对应节点，不妨在手机端优先把日常主力组切到它们试试，但记得同时核对公司 Wi-Fi 是否屏蔽了 UDP 端口（公司网禁 UDP 时切回基于 TCP 443 端口的 VLESS Reality 或 Trojan 节点即可）。
4. **换新 iPhone 之前别忘导出本地覆写**：
   哪怕开了 iCloud 同步，换机前顺手进“覆写”和“配置文件”把常用的几个自定义 YAML 文本复制备份到备忘录或 Git 私有仓库，永远是最稳妥的双保险。

### 顺手核对：Stash 里最容易被忽略的三个性能开关

如果你用了一段时间觉得 Stash 在 iPhone 上偶尔发热、或者切网页时有一瞬间的卡顿，进设置和覆写里翻一下这三个细节：

- **关闭长期的“全量 HTTP 抓包”**：Stash 的“请求”页面平时只记录连接元数据（域名、规则、节点、流量），开销极低；但如果你为了调试某个网页开了全量 Body 捕获或 MITM 全域名解密，用完一定要立刻关掉，否则不仅狂吃 50MB 内存，还会显著增加手机发热量。
- **善用 `sniffer`（域名嗅探）修正纯 IP 连接**：部分 App（例如 Telegram、某些海外游戏和嵌入式 WebView）直接拿 IP 发起连接，不带域名，导致常规域名分流规则匹配不到。在覆写里开启轻量 `sniffer`（嗅探 TLS SNI 和 HTTP Host，跳过常见的国内直连端口），能让分流准确度再上一个台阶。
- **定期清理长期不用的旧配置文件**：很多用户试过七八家机场，全留在 Stash 配置文件列表里且都开着后台自动更新。把停用或已过期的机场配置删掉，只留当前在用的主力 + 备用两份，软件启动速度和同步速度都会干脆很多。


