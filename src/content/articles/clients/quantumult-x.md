---
title: "Quantumult X（圈 X）使用教程：机场节点订阅、分流策略组与重写去广告指南"
seoTitle: "Quantumult X机场教程：圈X订阅导入、分流策略与重写配置｜机场地图"
description: "详解 iOS 进阶代理工具 Quantumult X（圈 X）的机场订阅添加、分流规则与策略组绑定、Rewrite 重写与 MITM 证书配置要点，以及与小火箭、Stash 的差异取舍。"
slug: "clients/quantumult-x"
permalink: "/clients/quantumult-x/"
category: "clients"
categoryLabel: "客户端教程"
pageType: "tutorial"
primaryKeyword: "Quantumult X机场"
secondaryKeywords: ["圈X机场", "Quantumult X订阅", "Quantumult X分流配置", "iOS圈X教程"]
directAnswer: "Quantumult X（圈 X）是 iOS 平台最受进阶玩家欢迎的网络调试与代理工具，核心优势在于高度自由的分流策略组、成熟的 Rewrite 重写生态与定时脚本能力。配合机场使用时，建议先导入一份维护良好的远程基础配置文件，再在“节点 → 引用（订阅）”中粘贴机场的 Quantumult X 专用订阅链接并绑定策略组即可。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: false
popular: true
platform: "iOS"
tags: ["Quantumult X", "圈X", "iOS机场", "分流规则", "Rewrite重写"]
relatedPaths:
  - "/clients/ios/"
  - "/clients/shadowrocket/"
  - "/clients/stash/"
  - "/tutorials/subscription-import/"
  - "/tutorials/client-compatibility/"
  - "/troubleshooting/subscription-failed/"
references:
  - "Quantumult X 官方文档仓库：https://github.com/crossutility/Quantumult-X"
  - "Quantumult X 官方配置文件样例：https://raw.githubusercontent.com/crossutility/Quantumult-X/master/sample.conf"
faqs:
  - question: "新手买 iOS 客户端，应该直接买 Quantumult X 还是买 Shadowrocket？"
    answer: "如果你只是想买个软件导入机场稳定刷外网，Shadowrocket（约 2.99 美元）上手门槛远低于 Quantumult X（约 7.99 美元），且对 Hysteria2、VLESS Reality 等新协议的支持更全面。只有当你明确需要精细策略组、HTTP 重写去广告、抓包调试或定时签到脚本时，才推荐入手 Quantumult X。"
  - question: "为什么把机场的通用订阅直接导入 Quantumult X 后看不到任何节点？"
    answer: "Quantumult X 对订阅格式和协议支持有严格要求。请确认在机场后台复制的是“Quantumult X 专用订阅”，或者先检查机场是否全线使用了圈 X 当前版本不支持的协议（例如部分纯 Hysteria2 节点在未适配格式中会被静默过滤）。必要时在设置里配置资源解析器或对照协议兼容表排查。"
  - question: "Quantumult X 底部彩色风车图标有三种颜色，分别代表什么模式？"
    answer: "长按右下角风车图标可以切换三种运行模式：彩色（分流模式，日常必选）、蓝色/单色全部代理（所有流量强行走代理节点，仅排错时临时用）、黄色/全部直连（暂停代理转发，但仍保留本地重写、抓包和规则记录能力）。"
  - question: "开启 MITM（中间人解密）去广告有什么需要注意的安全事项？"
    answer: "开启 MITM 需要在手机上安装并信任 Quantumult X 生成的自签名 CA 根证书，仅建议在明确信任规则来源的前提下开启，且切勿导入来历不明的第三方重写脚本。不要将网银、支付类域名加入 MITM hostname，以防触发安全拦截或隐私风险。"
  - question: "圈 X 经常后台自动闪退、顶部 VPN 图标隔半小时就掉怎么解决？"
    answer: "十有八九是触发了 iOS Network Extension 的 50MB 内存红线。检查分流引用里是不是塞了超过 5 万行的巨型广告/域名库，或者挂载了太多大型 JavaScript 重写脚本。精简掉重复的分流和重写引用、关闭不需要的抓包历史记录，稳定性会立刻回来。"
  - question: "策略组里明明选了机场节点，为什么打开对应网站还是走直连或者报超时？"
    answer: "按两步查：第一，确认该分流引用（filter_remote）里绑定的策略组名称和你在 `[policy]` 里定义的名称完全一致（大小写、空格和 Emoji 差一个字都会失配）；第二，在右下角打开“网络活动”看这条请求实际命中了哪一条规则，往往是被排在更前面的另一条规则提前截胡了。"
howToSteps:
  - name: "通过非国区 Apple ID 购买安装 Quantumult X"
    text: "在 App Store（美区/港区等非国区）搜索并买断下载正版 Quantumult X，注意切勿在系统 iCloud 中登录他人共享账号。"
  - name: "导入精简的基础配置文件"
    text: "点击右下角风车图标进入设置，在“配置文件 → 下载”中导入一份结构清晰、体积精简的基础分流模板，省去从零手写策略组和 DNS 的麻烦。"
  - name: "添加机场的 Quantumult X 专用订阅资源"
    text: "在设置页找到“节点 → 引用（订阅）”，点右上角“+”号，输入标签名并粘贴机场后台提供的 Quantumult X 订阅链接，保存后等待自动拉取节点。"
  - name: "核对分流策略组与节点标签绑定"
    text: "返回首页，检查各个策略组（如默认代理、流媒体、AI 服务、国内直连）是否正确关联到了刚导入的机场订阅节点，长按可测速或手动指定地区。"
  - name: "切换为彩色分流模式并开启顶部代理开关"
    text: "长按右下角风车确认处于“分流模式”，打开右上角总开关并授权系统添加 VPN 配置，实测国内外网站和 AI 服务分流是否准确。"
  - name: "按需配置轻量 Rewrite 重写与 MITM 证书"
    text: "仅在需要去广告或网页重定向时，逐步添加可信来源的 `[rewrite_remote]`，生成并安装 CA 根证书后在 iOS“关于本机 → 证书信任设置”中手动信任。"
order: 13
---

在 iOS 代理客户端里，**Quantumult X（社区里几乎都简称“圈 X”）** 是个非常有性格的工具。它不像 [Shadowrocket](/clients/shadowrocket/) 那样花 \$2.99 买完、贴个订阅 30 秒就能跑起来，也不像 [Stash](/clients/stash/) 那样直接吞下 Clash YAML 零配置开箱。圈 X 卖 \$7.99，打开之后满屏的 `[server_remote]`、`[filter_remote]`、`[rewrite_remote]`、`[mitm]`、`[task_local]`，很多新手买完半小时就被劝退，甚至开始怀疑自己是不是交了智商税。

说句大实话：**如果你只是想连个机场刷 YouTube、查资料、用 ChatGPT，根本没必要买圈 X**。买个小火箭或者 Stash 省钱又省心。圈 X 真正的护城河，在于它把“代理分流器”和“移动端 HTTP/HTTPS 调试重写引擎”揉在了一起——精准到单个域名的策略组路由、极其成熟的社区 Rewrite 去广告生态、内置网络活动抓包、以及定时 JavaScript 任务（Task）。一旦你把它的底层逻辑理顺，它就是 iPhone 上最顺手的网络瑞士军刀。

这篇教程按实战配置顺序，从底层模块拆解、协议兼容避坑、机场订阅与策略组绑定、真实配置文件示例、Rewrite 与 MITM 安全操作，一直讲到内存溢出与策略失配的排错矩阵，帮你把圈 X 真正配透。

## 一、先看懂圈 X 的六大核心模块（别再瞎点菜单）

圈 X 的所有功能其实都对应着同一份纯文本配置文件（`Quantumult X.conf`）里的不同区块。你在界面里点的每一个按钮，本质上都是在修改这份文件里的某一段。先把下面这张对照表看明白，你就不会在设置页里迷路：

| 界面入口 | 配置文件对应区块 | 核心作用 | 机场用户是否必配 | 高频踩坑点 |
| :--- | :--- | :--- | :--- | :--- |
| 节点 → 引用（订阅） | `[server_remote]` | 导入机场的订阅链接 | **必配** | 错填 Clash YAML 链接，或未开资源解析器导致节点为 0 |
| 分流 → 引用 | `[filter_remote]` | 决定哪些域名/IP 走哪个策略组 | **强烈推荐** | 塞入十几万行巨型分流库，直接把 50MB 内存撑爆闪退 |
| 策略组（首页卡片） | `[policy]` | 把节点按地区/延迟/用途打包供分流调用 | **强烈推荐** | 策略组 `server-tag-regex` 没匹配到机场标签，导致组里空空如也 |
| 重写 → 引用 | `[rewrite_remote]` | 屏蔽 App 开屏/信息流广告、重定向网页 | 进阶按需 | 开了重写却没开 MITM，或者导入了失效脚本导致 App 刷不出图 |
| MITM | `[mitm]` | 解密指定域名的 HTTPS 流量供重写修改 | 仅用重写时开 | 装完描述文件忘了去“关于本机 → 证书信任设置”里打开开关 |
| 调试 / 定时任务 | `[task_local]` | 定时跑 JS 脚本（签到、汇率、流量查询等） | 可选 | 跑了太多高频脚本导致后台唤醒频繁、耗电飙升 |

记住圈 X 的一条数据流向铁律：**App 发起请求 → 先看 `[dns]` 解析 → 进入 `[filter_local]` / `[filter_remote]` 从上到下匹配规则 → 命中后交给对应的 `[policy]` 策略组 → 策略组挑选 `[server_remote]` 里的具体节点发出（同时若命中 `[rewrite]` + `[mitm]` 则改写请求或响应）**。只要这条链路在脑子里是清晰的，以后任何分流不生效的问题，翻一眼“网络活动”日志就能秒定位。

## 二、协议兼容性先打预防针：圈 X 不是什么机场都通吃

在把订阅往圈 X 里填之前，必须先核对一个现实问题：**Quantumult X 对新兴代理协议的跟进速度远不如 Shadowrocket 和 sing-box**。

具体现状可以看下面这张兼容表（更完整的全客户端对比见 [客户端与协议兼容性指南](/tutorials/client-compatibility/)）：

| 协议类型 | Quantumult X 支持情况 | 实操建议 |
| :--- | :--- | :--- |
| Shadowsocks（SS / AEAD / 2022） | 原生完整支持 | 稳妥，圈 X 兼容性最好的主力协议之一 |
| Trojan（含 WS / TLS） | 原生完整支持 | 非常稳，机场主流协议，闭眼用 |
| VMess（TCP / WS / TLS） | 原生完整支持 | 稳定可用，注意手机系统时间必须自动同步 |
| VLESS（含 Reality / Vision） | 较新版本已逐步支持，需核对格式 | 机场需输出标准 QX 格式或配合新版资源解析器 |
| Hysteria2 / TUIC v5 | **历史短板，不同版本/格式支持受限** | 如果机场全线都是纯 Hysteria2，优先换 [Shadowrocket](/clients/shadowrocket/) 或 [Stash](/clients/stash/) |

这也是为什么在选机场配合圈 X 时，一定要先看面板是否提供 **Quantumult X 专用订阅**（或兼容的 SS/Trojan/VMess 节点）。如果你正在 [2026 机场排行榜](/airport-ranking/) 中挑选主力与备用——比如排名靠前的 [光年梯](/reviews/guangnianti/)（89 元/年小包或 18 元/120G 月付）、[极连云](/reviews/jilianyun/)（96 元/年或 399 元/600G 不限时）、[快狸](/reviews/kuaili/)、[速界](/reviews/sujie/)、[边缘节点](/reviews/bianyuan-jiedian/)、[可信云](/reviews/kexinyun/)，下单前或者刚买完首月时，先在各家官网用户后台确认订阅栏里有没有现成的 Quantumult X 入口，再按下面的步骤导入，最稳妥。

## 三、从零到顺手：机场订阅导入与策略组实战配置

### 第一步：用一份干净的基础配置打底（别纯手工从零敲）

刚装好的圈 X 是个空壳，只有最基础的内置骨架。最省事的做法是先导入一份结构清晰、体积精简的基础配置文件，再把里面的机场订阅换成你自己的。如果你更习惯自己掌控每一行配置，可以直接参考下面这份我精简过的实战骨架（涵盖了 DNS 防泄露、策略组自动正则筛选、AI 独立分流和国内直连）：

```ini
[general]
server_check_url=http://cp.cloudflare.com/generate_204
geo_location_checker=http://ip-api.com/json/?lang=zh-CN, https://raw.githubusercontent.com/KOP-XIAO/QuantumultX/master/Scripts/IP_API.js
network_check_url=http://www.baidu.com
dns_exclusion_list=*.cmpassport.com, *.jegotrip.com.cn, *.icitymobile.mobi, id6.me, *.qq.com, *.tencent.com, *.weixin.com
excluded_routes=192.168.0.0/16, 172.16.0.0/12, 10.0.0.0/8, 100.64.0.0/10, 127.0.0.0/8
resource_parser_url=https://raw.githubusercontent.com/KOP-XIAO/QuantumultX/master/Scripts/resource-parser.js

[dns]
server=223.5.5.5
server=119.29.29.29
doh-server=https://dns.alidns.com/dns-query
no-ipv6

[policy]
static=DefaultProxy, direct, img-url=https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Rocket.png
static=AI-Service, proxy, img-url=https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Bot.png
static=Streaming, proxy, img-url=https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Netflix.png
url-latency-benchmark=Auto-HK, server-tag-regex=(香港|HK|Hong Kong), check-interval=600, tolerance=30
url-latency-benchmark=Auto-JP-SG, server-tag-regex=(日本|新加坡|JP|SG|Japan|Singapore), check-interval=600, tolerance=50

[server_remote]
# 把下面这行 URL 替换成你的机场 Quantumult X 专用订阅链接
https://your-airport.example/sub?token=xxx&flag=quantumultx, tag=主力机场, force-policy=proxy, update-interval=86400, opt-parser=true, enabled=true

[filter_local]
host-suffix, openai.com, AI-Service
host-suffix, chatgpt.com, AI-Service
host-suffix, anthropic.com, AI-Service
host-suffix, claude.ai, AI-Service
host-suffix, gemini.google.com, AI-Service
host-suffix, apple.com, direct
host-suffix, icloud.com, direct
geoip, cn, direct
final, DefaultProxy
```

注意上面配置里的三个关键细节，新手极容易漏掉：

1. **`opt-parser=true` 与 `resource_parser_url`**：如果你的机场没有专门输出 Quantumult X 格式，只给了通用 Base64 或 Clash YAML 订阅，打开 `opt-parser=true` 并配好 `resource_parser_url`（资源解析器），圈 X 就能在拉取订阅时自动把别的格式转译成自己认得的节点格式。不过，**如果机场后台本来就提供了原生 Quantumult X 专用订阅，建议关闭 `opt-parser`**，省去一层转换脚本的延迟和出错概率。
2. **`check-interval=600`**：自动测速策略组（`url-latency-benchmark`）的检测间隔不要设成 30 秒或 60 秒！太短的测速间隔会让 iPhone 后台频繁唤醒网卡，不仅掉电飞快，还会让部分对并发连接敏感的机场风控。日常设成 `600`（10 分钟）甚至更长，或者干脆用 `static` 手动选定最稳的节点，体验反而更丝滑。
3. **`no-ipv6`**：国内不少家庭宽带和手机 5G 的 IPv6 路由在走代理时容易出现双栈回退卡顿（网页白屏等 5 秒才突然加载出来），在 `[dns]` 下加上 `no-ipv6` 通常能立竿见影。

### 第二步：在图形界面里添加机场订阅（不改代码也能操作）

如果你不想直接编辑文本配置文件，走图形界面也很顺手：

1. 点击右下角 **风车图标** 进入设置页面。
2. 在“节点”一栏点 **引用（订阅）**，再点右上角 **+** 号。
3. **标签** 填机场简称（比如 `主力机场` 或 `备用按量包`），**资源路径** 粘贴机场的 Quantumult X 订阅链接。
4. **资源解析器** 开关：如果是 QX 专用链接就关掉；如果是通用/Clash 链接就打开（前提是“工具与分析 → 资源解析器”里已填好解析器脚本地址）。
5. **UDP 转发** 建议打开（看视频、语音和部分游戏需要），**TFO（TCP Fast Open）** 保持关闭（国内不少运营商对 TFO 兼容不佳，开了反而容易丢包）。
6. 点右上角 **√** 保存，随后回到“节点 → 引用”下拉刷新，看到右侧出现具体节点数量（例如 `42`）才算导入成功。

### 第三步：核对首页策略组与三种风车模式

回到圈 X 首页，你会看到刚才建好的策略组卡片（如 `DefaultProxy`、`AI-Service`、`Streaming`）。点击每个策略组，确认里面能看到刚拉取下来的机场节点，然后按场景选好：

- **`DefaultProxy`（默认海外代理）**：选延迟最低的香港、台湾或新加坡节点，或者绑到 `Auto-HK` 自动测速组。
- **`AI-Service`（ChatGPT / Claude / Gemini）**：务必选日本、新加坡、台湾或美国节点，千万别选香港，否则直接触发地区拦截（详参 [机场节点选择教程](/tutorials/node-selection/)）。
- **`Streaming`（Netflix / Disney+）**：选机场标注了流媒体解锁的地区节点。

接着 **长按右下角风车图标**，你会看到三种运行模式：
- **彩色风车（分流模式）**：99% 的日常时间必须停留在这个模式。国内外分流、策略组、重写全部按规则生效。
- **蓝色风车（全部代理）**：所有流量强制走代理节点。只在怀疑某个海外网站被规则漏掉、需要快速验证节点本身通不通时临时切过去，测完立刻切回彩色。
- **黄色风车（全部直连）**：所有流量走本地宽带直连，但圈 X 的本地 VPN 通道仍开着，Rewrite 去广告和网络抓包依然工作。适合在家里连着软路由科学上网、只想用圈 X 去广告的场景。

最后打开右上角总开关，首次启动按系统提示允许添加 VPN 配置并验证 Face ID，随便开一个海外网页和一个国内 App 验证分流是否正常。

## 四、策略组进阶与多机场整合：把圈 X 用出真正价值

如果只建一个总代理组、手动点选节点，那你根本没发挥出圈 X 五分之一的功力。真正让老玩家离不开放不下的，是 `[policy]` 区块极其灵活的策略组嵌套与多机场调度能力。

### 1. 四种核心策略组类型怎么选

圈 X 的 `[policy]` 并不只有“手动选择”和“自动测速”两种，日常最常用的是下面四类：

| 策略组类型 | 关键字 | 工作逻辑 | 最适合的场景 |
| :--- | :--- | :--- | :--- |
| 手动选择 | `static` | 人工在首页点选具体节点或嵌套的子策略组 | 总代理（`DefaultProxy`）、ChatGPT/Claude 固定落地 |
| 延迟测速 | `url-latency-benchmark` | 定期向 `server_check_url` 发请求，自动切到最低延迟节点 | 香港/日本日常网页自动择优（务必设 `tolerance=30` 以上防频繁跳动） |
| 故障转移 | `available` | 按节点顺序死盯第一个节点，只有当前节点彻底超时才切下一个 | 对 IP 固定有强需求的场景（如登录敏感账号、游戏挂机、防止触发风控） |
| 负载均衡 | `round-robin` | 把并发请求轮流分发给组内不同节点 | 极少数需要多线程分散带宽的场景，**日常浏览和登录账号切忌使用** |

特别强调一下 **`available`（故障转移）** 和 **`tolerance`（容差值）**：很多新手喜欢把 AI 策略组设成 `url-latency-benchmark` 且不设容差，结果节点 A 110ms、节点 B 105ms，每隔几分钟就自动切一次出口 IP，ChatGPT 或 Claude 后台看到你的账号一小时内在日本、新加坡、美国之间反复横跳，直接弹验证甚至封号。正确做法是：**AI 和流媒体策略组一律用 `static` 手动锁定单节点，或者用 `available` 故障转移**；只有日常普通网页冲浪才用 `url-latency-benchmark` 且把 `tolerance` 设为 `40`–`50`（意思是只有新节点比当前节点快 50ms 以上才切换，避免无意义抖动）。

### 2. 多机场订阅融合：主力 + 备用无感兜底

在 `[server_remote]` 里同时接入两家机场（比如把 [光年梯](/reviews/guangnianti/) 设为主力、把 [极连云](/reviews/jilianyun/) 的不限时包设为备用）后，你可以用 `server-tag-regex` 配合 `tag` 把两家节点干净地揉进一套策略体系里：

- 给主力机场打标签 `tag=主力`，给备用机场打标签 `tag=备用`。
- 建一个 `主力-香港` 自动测速组和一个 `备用-全区` 故障转移组，再把它们共同嵌套进首页的 `DefaultProxy` 策略组里。
- 平时完全走主力，哪天主力临时维护或晚高峰拥堵，在首页点一下切到 `备用-全区` 就能无缝续命，不用重新导入配置，也不用重调任何分流规则。

## 五、DNS 调优与 `dns_exclusion_list`：治好那些莫名其妙的卡顿

在 iOS 代理排障里，一半“明明连上了但 App 刷不出来”的怪毛病，根源都在 DNS。圈 X 的 `[dns]` 区块有几个非常值得花两分钟搞懂的参数：

1. **为什么必须配置 `dns_exclusion_list`？**
   圈 X 默认开启 Fake-IP（虚拟 IP 映射）来加快分流匹配速度，但国内运营商的**本机号码一键登录（如 `*.cmpassport.com`、`id6.me`）**、某些银行 App 的底层风控组件、以及微信/QQ 的部分长连接域名，如果拿到了 `198.18.x.x` 这种 Fake-IP，会直接判定网络异常，表现为“App 里点一键登录无限转圈”或“微信语音接通没声音”。把这些域名写进 `[general]` 里的 `dns_exclusion_list`，圈 X 就会返回真实 IP 给系统，瞬间药到病除。
2. **上游 DNS 别乱填海外地址**：
   很多人喜欢在 `[dns]` 里直接写 `8.8.8.8` 或 `1.1.1.1`，以为这样更干净。实际上，在圈 X 里 `[dns]` 主要负责解析**直连域名（国内网站和机场入口域名）**。如果国内域名拿去问海外 DNS，不仅解析慢、容易被干扰，还会把腾讯、阿里、B 站的 CDN 解析到海外边缘节点，导致你看 B 站反而卡成 PPT。老老实实用国内公共 DNS（`223.5.5.5`、`119.29.29.29`）或者搭配阿里/腾讯 DoH，海外域名交给代理节点远端解析，才是速度与防泄露的最佳平衡。
3. **局域网与公司内网排查（`excluded_routes`）**：
   如果你在家里需要访问群晖 NAS、路由器后台（`192.168.1.1`），或者在公司需要连内网 OA，务必确认 `[general]` 中的 `excluded_routes` 包含了 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 和 `100.64.0.0/10`（Tailscale/CGNAT 常用网段），防止私有流量被吸进虚拟网卡里打转。

## 六、Rewrite 重写与 MITM：圈 X 的灵魂与红线

很多人咬牙花 \$7.99 买圈 X，冲的就是去开屏广告、去信息流广告、去公众号底部广告以及网页自动重定向。这一套能力由 **Rewrite（重写规则）** 和 **MITM（HTTPS 中间人解密）** 共同完成。

### 1. 为什么加了重写规则却完全没效果？

新手十有八九卡在 MITM 证书信任上。完整流程必须是 4 步闭环，漏掉任何一步都不生效：

1. 在圈 X 设置里进入 **重写 → 引用**，点 `+` 号添加可信来源的 `.conf` 重写规则，并打开“重写”总开关。
2. 进入设置页的 **MITM**，点击 **生成证书**，然后点击 **配置证书**（浏览器会弹出下载描述文件，点允许）。
3. 切到 iPhone 系统 **设置 → 通用 → VPN 与设备管理**，找到刚下载的 Quantumult X 证书，点安装并输入锁屏密码。
4. **最容易忘的一步**：回到 iPhone 系统 **设置 → 通用 → 关于本机**，滑到最底部点 **证书信任设置**，把 Quantumult X 根证书后面的开关打开。
5. 回到圈 X，打开 **MITM** 总开关，确保目标域名已经被自动或手动写进了 `hostname` 列表。

### 2. MITM 安全与避坑三条铁律

我见过太多人图省事，在网上随便搜了个“圈 X 懒人全家桶配置”直接导进去，结果三天后支付宝打不开、工商银行闪退、甚至担心自己账号安全。用 MITM 必须守住三条底线：

- **只用纯规则型去广告，远离来源不明的复杂 JS 解锁脚本**：纯正则 `reject` / `reject-200` / `reject-img` 规则只是把广告请求直接掐断，不读取你的账号信息；而经过混淆加密的第三方 JavaScript 脚本如果挂在高频域名上，存在极高的隐私风险。
- **把金融、支付和 Apple 核心域名排除在 MITM 之外**：在 `[mitm]` 的 `hostname` 前加上 `-` 号可以强制跳过解密，例如 `-*.alipay.com, -*.icbc.com.cn, -*.apple.com`。很多银行 App 内置了证书固定（SSL Pinning），一旦被 MITM 拦截就会直接判定遭遇中间人攻击而拒绝联网。
- **按需精简重写数量**：不要一次性挂载十几个大而全的广告合集。你手机上只装了 5 个常用 App，就只挑针对这几个 App 的轻量去广告模块，既省电又不误伤正常业务。

### 3. 定时任务（`[task_local]`）与 iPad / Mac 端体验说明

圈 X 的另一个特色是内置了类似 Linux Cron 的定时任务引擎（`[task_local]`），可以按固定时间触发 JavaScript 脚本，比如每天早上自动查询机场剩余流量并推送系统通知、查询汇率或快递进度。给新手两条实用忠告：

- **不要拿定时任务去跑灰色自动签到薅羊毛**：现在绝大多数商业 App 都有设备指纹和行为风控，挂自动签到脚本不仅经常失效要反复维护，还容易触发账号异常验证，得不偿失。
- **控制任务数量和频率**：只留 1–3 个真正刚需的轻量通知脚本（比如订阅到期提醒），Cron 周期设为每天一次即可，别设成每 5 分钟跑一次白白耗电。

至于多端运行，买断 iOS 版 Quantumult X 后，在 **iPadOS** 和搭载 **Apple Silicon（M1/M2/M3/M4）芯片的 Mac** 上都可以用同一个外区 Apple ID 直接下载运行（Mac 端以 iPad 应用兼容模式运行），且支持通过 iCloud Drive 备份和同步本地配置文件。不过实话实说，在 macOS 桌面上跑 iPad 版的圈 X 终究不是原生桌面体验——窗口缩放、快捷键和命令行终端代理接管都不如原生桌面客户端顺手。Mac 主力还是更推荐配合 [Clash Verge Rev](/clients/clash-verge/) 或 [Stash](/clients/stash/)，手机和平板留给圈 X 发挥特长。

## 七、学会看“网络活动”：比瞎猜快十倍的排错武器

圈 X 底部中间有一个类似放大镜/波纹的图标，叫 **网络活动（Activity）**，这是它比很多客户端更适合进阶玩家的核心原因。以后不管遇到“为什么这个网页打不开”“为什么刷抖音耗了我机场流量”“为什么去广告没生效”，别到处发帖问，直接点开“网络活动”看最近 5 秒的请求记录：

- **看命中策略（Policy）**：如果访问 `chatgpt.com` 显示走了 `香港 01`，说明它没命中你的 `AI-Service` 规则，检查 `[filter_local]` 或 `[filter_remote]` 顺序，把 AI 规则提到通用代理规则前面。
- **看规则来源（Rule）**：如果打开国内某 App 显示走了 `FINAL → DefaultProxy`，说明它的域名没被国内规则库收录，点击这条记录，把它的主域名一键加进 `[filter_local]` 设为 `direct` 即可。
- **看状态与耗时（Status / Latency）**：如果一直卡在 `DNS` 阶段，检查 `[dns]` 里的服务器是否可用；如果卡在 `Connecting` 或报 `TLS handshake failed`，大概率是节点入口挂了或协议不兼容，直接换节点或切到 [机场连接失败排查](/troubleshooting/connection-failed/) 排查。
- **排查完记得清理或别长期开全量抓包**：正常日常使用不需要开 Body 级抓包，开着只为了临时调试。

## 八、Quantumult X 常见故障精确诊断矩阵

把圈 X 社区和读者工单里出现频率最高的 8 类问题整理成下面这张诊断表，按现象逐条核对即可：

| 故障现象 | 真实成因 | 排查动作 | 根治方案 |
| :--- | :--- | :--- | :--- |
| 导入机场订阅后节点数为 `0`，或只看到到期提示 | 贴错成了 Clash YAML 链接且未开解析器；或机场全线是圈 X 不支持的协议；或套餐已过期 | 浏览器直开订阅链接看原文内容；核对面板是否提供 QX 专用链接 | 换用机场后台的 Quantumult X 专用订阅；若只有通用/Clash 订阅则开启 `opt-parser=true` 并配好解析器；若全线为不支持协议则换小火箭或 Stash |
| 首页策略组点进去是空的，或者只有 `direct`/`reject` | `[policy]` 里的 `server-tag-regex` 正则表达式没匹配到机场节点名称，或没勾选对应订阅标签 | 长按策略组选编辑，检查资源标签勾选状态和正则筛选词 | 去掉过于苛刻的正则条件，或按机场真实节点命名（如 `HK` vs `香港`）修改正则 |
| 开启圈 X 后，隔二三十分钟顶部 VPN 图标自己消失 | 触发 iOS Network Extension 50MB 内存限制被系统强杀（OOM） | 统计分流引用和重写引用的总行数，检查是否挂载了多个超大广告库 | 删掉冗余的巨型规则集，把总规则控制在 2 万～3 万行以内，停用不常用的重型 JS 脚本 |
| 加了 Rewrite 去广告规则，App 里广告照弹不误 | MITM 开关未开、CA 证书未在“关于本机 → 证书信任设置”里手动信任，或 App 改版换了广告域名 | 检查系统证书信任开关；打开“网络活动”看对应域名有没有小锁解密标记 | 补齐证书信任步骤；更新最新的轻量重写规则；注意部分使用 QUIC/HTTP3 的 App 需要同时在分流里对广告域名做 `reject` |
| 某些国内银行、政务或航空公司 App 报“网络连接异常” | 域名被误纳入了 MITM 解密触发 SSL Pinning，或被错误分流走了海外代理 | 在“网络活动”中搜该 App 域名，看是否走了代理或触发 MITM | 将该域名加入 `[filter_local]` 走 `direct`，并在 `[mitm]` 中用 `-域名` 排除解密 |
| 节点测速正常，但点击网页首屏要等 3–5 秒才加载 | IPv6 双栈回退超时，或 `[dns]` 里的上游 DNS 在当前宽带丢包 | 临时切 5G 或在 `[dns]` 中测试开关 `no-ipv6` | 在 `[dns]` 中添加 `no-ipv6`，保留国内 `223.5.5.5` + `119.29.29.29` 作为稳定上游 |
| 手动改完配置点了保存，提示语法错误或保存不生效 | 配置文件中混入了中文逗号、缺失 `=` 号、或 `[policy]` 与 `[filter]` 策略名拼写不一致 | 留意圈 X 顶部弹窗提示的具体行号 | 用纯文本编辑器检查对应行，确保全部使用英文半角逗号，策略组名称一字不差 |
| 订阅更新报错 `403` / `404` / `Timeout` | 订阅域名在本地被阻断、Token 被重置、或短时间刷新太频繁触发限流 | 把订阅 URL 贴到 Safari 直开测试 | 按 [机场订阅失效排查](/troubleshooting/subscription-failed/) 区分网络阻断与账号异常，必要时切蜂窝网络或换机场备用域名 |

## 九、多端协同与选型建议：圈 X 适合和谁搭档？

圈 X 目前只覆盖苹果移动与桌面生态（iOS / iPadOS / Apple Silicon Mac 通过 iPad 应用运行），没有 Windows、Android 或 Linux 版本。如果你同时用多台设备，我建议按下面这套思路搭配，别强求全平台用同一个客户端：

- **iPhone 用 Quantumult X + Windows/Mac 用 [Clash Verge Rev](/clients/clash-verge/)**：两边各自订阅机场后台对应的专用链接（QX 用 Quantumult X 订阅，电脑用 Clash 订阅），互不干扰。
- **如果你嫌维护两套规则太累**：直接把 iPhone 换成 [Stash](/clients/stash/)，电脑继续用 Clash Verge Rev，两边共用同一份 Clash YAML 订阅，策略组和分流体验几乎一模一样。
- **如果你预算有限、只求省心稳定**：iPhone 直接买 \$2.99 的 [Shadowrocket](/clients/shadowrocket/)，把省下来的预算拿去升级一条更稳的线路或配一个备用不限时流量包（比如在 [2026 机场排行榜](/airport-ranking/) 里挑个年付小包做备份），实际网络体验的提升远比换贵客户端明显得多。

最后提醒一句：折腾圈 X 很容易掉进“到处找 2000 行懒人配置、挂 30 个去广告脚本、每天盯着测速数字看”的陷阱。真正好用、能长期稳如老狗的圈 X 配置，永远是**精简、克制、每一条规则你都知道它干嘛用的**配置。先跑通机场订阅和基础分流，用顺手一周后，再按需一条一条加自己真正需要的 Rewrite，这才是老玩家的正确玩法。

## 十、配置备份、换机迁移与 60 秒上线验收清单

很多人把圈 X 调教了大半年，换新 iPhone 的时候才发现配置全丢了，又得从头翻收藏夹找链接。其实圈 X 的备份和迁移非常干净：

1. **开启 iCloud 同步备份**：在圈 X 设置最底部的“配置文件”里，点击右上角导出或将当前配置直接存入 iCloud Drive 的 `Quantumult X` 文件夹。换新手机后用同一个 Apple ID 下载圈 X，直接从 iCloud 选回那份 `.conf` 文件，所有策略组、机场订阅链接、分流规则、重写引用都会秒级还原。
2. **MITM 证书需要重新生成或迁移**：如果换机后不想重新信任证书，可以在旧手机的“MITM → 导出证书”里导出 `.p12` 证书文件并设好密码，传到新手机导入后再去“关于本机 → 证书信任设置”打开信任；嫌麻烦的话，直接在新手机重新点一次“生成证书 + 安装 + 信任”也就 30 秒的事，更安全。
3. **定期清理失效的远程引用**：半年一次检查 `[filter_remote]` 和 `[rewrite_remote]` 里的 GitHub Raw 链接。社区里不少个人维护的规则仓库隔一两年就会归档删库，导致圈 X 每次更新资源都报错超时。把死链删掉、只留仍在活跃维护的核心分流库，整个客户端会清爽很多。

配完之后，花 60 秒核对下面 6 条验收项，全部打勾就可以放心当主力用了：

- 右下角风车图标处于**彩色（分流模式）**，不是蓝色全部代理，也不是黄色全部直连。
- `[server_remote]` 里至少有一家主力机场订阅拉取到了完整节点列表，且没有出现协议不支持导致的空列表；刚需用户建议备第二家机场冷备（可参考 [2026 机场排行榜](/airport-ranking/) 选配）。
- 首页 `AI-Service` 策略组已用 `static` 或 `available` 锁定日本/新加坡/台湾/美国节点，避免香港 IP 触发地区拦截。
- `[dns]` 里保留国内公共 DNS 并加上了 `no-ipv6`，`[general]` 中已排除局域网网段和国内运营商一键登录域名。
- 打开“网络活动”实测访问微信/淘宝显示 `direct`，访问 Google/YouTube 显示走默认代理，访问 ChatGPT 显示走 `AI-Service`。
- 如果启用了 MITM 去广告，已确认网银、支付宝和支付类域名未被纳入解密范围，且规则总行数控制在 3 万行以内，防止触发 iOS 50MB 内存上限闪退。

### 顺手记下老手的“极简维护节奏”

圈 X 最忌讳天天改配置。调通之后，按这个节奏维护就够了：

- **平时几乎不管它**：机场订阅设置 `update-interval=86400` 每天自动刷新一次，常规规则放着自动跑；遇到某个新装的国内 App 变慢，花 10 秒看一眼“网络活动”，把域名顺手丢进 `[filter_local]` 走 `direct` 即可。
- **每季度清理一次死链**：进设置点一次“更新全部资源”，如果看到某条远程分流或重写链接连续报错 404 或超时，直接删掉或替换成活跃仓库，避免每次启动白白卡在拉取资源阶段。
- **大版本升级 iOS 前导出一份备份**：每年升级 iOS 大版本之前，手动把 `.conf` 导出存进“文件”或 iCloud Drive，哪怕极端情况下需要重装 App，一分钟就能恢复原貌。


