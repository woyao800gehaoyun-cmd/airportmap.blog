---
title: "主流代理协议全面对比：SS、SSR、V2Ray、Trojan、VLESS 与 sing-box 区别指南"
seoTitle: "代理协议区别：SS、V2Ray、Trojan、VLESS 与 sing-box 全面对比｜机场地图"
description: "从工程实战视角拆解 Shadowsocks、SSR、V2Ray（VMess）、Trojan、VLESS/REALITY 与 sing-box 的底层封包原理、字节开销、手机续航发热、uTLS 指纹、时间同步避坑与客户端内核兼容性，彻底讲清 SS 和 V2Ray 哪个好、Trojan 和 V2Ray 区别在哪。"
slug: "protocols"
permalink: "/protocols/"
category: "protocols"
categoryLabel: "代理协议"
pageType: "topic"
primaryKeyword: "代理协议区别"
secondaryKeywords: ["SS和V2Ray哪个好", "Trojan和V2Ray区别", "代理协议对比", "机场协议怎么选", "uTLS指纹", "代理协议耗电"]
directAnswer: "代理协议的核心差异在于加密层数、封包开销、流量伪装方式与传输层依赖。专线（IEPL/IPLC）或国内 BGP 中转机场优先选 Shadowsocks（AEAD / SS-2022）或 Trojan，兼顾低首包延迟、高有效吞吐与移动端低发热；公网直连或复杂受限网络优先选 VLESS + XTLS Vision + REALITY，或需要套 CDN 时选 VMess + WS/gRPC + TLS；SSR 早已停更且存在安全与特征缺陷，应尽快迁移。客户端层面，基于 Mihomo（Clash Meta）的 Clash Verge Rev、支持多内核的 v2rayN 以及 sing-box 生态已能一站式兼容几乎所有现代协议。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: true
popular: true
tags: ["代理协议", "Shadowsocks", "V2Ray", "Trojan", "VLESS", "sing-box"]
relatedPaths: ["/protocols/ss/", "/protocols/v2ray/", "/protocols/trojan/", "/protocols/vless/", "/protocols/sing-box/", "/tutorials/client-compatibility/"]
references: ["Shadowsocks SIP002/SIP004/SIP022 官方规范文档", "Project V (V2Ray / V2Fly) VMess AEAD 协议说明", "Trojan-GFW 官方设计文档与 RFC 8446 (TLS 1.3)", "XTLS Project (Xray-core) VLESS、Vision 与 REALITY 技术规范", "SagerNet sing-box 官方架构与 Rule Set 文档", "Mihomo (Clash Meta) 内核协议兼容说明"]
faqs:
  - question: "SS 和 V2Ray 哪个好？"
    answer: "要看机场或自建节点走的是什么线路架构。如果走的是 IEPL/IPLC 专线或国内 BGP 中转入口，跨境段本身不在公网裸奔，Shadowsocks（尤其是 AEAD 与 SS-2022）省去了 TLS 握手与 WebSocket 封包，首包延迟更低、跑满千兆宽带更轻松、手机也更省电；如果是海外服务器公网直连，或者需要套 Cloudflare 等 CDN 救活被封 IP，V2Ray（VMess + WS/gRPC + TLS）的穿透力和存活周期明显更强。"
  - question: "Trojan 和 V2Ray 的核心区别是什么？"
    answer: "最本质的差异在于是否重复加密以及如何应对主动探测。V2Ray 是一个模块化平台，其经典协议 VMess 自己实现了一套 AEAD 加密、UUID 认证与 ±90 秒时间戳校验，套上 TLS 后等于加密了两次；Trojan 则不造轮子，直接复用标准 TLS 1.2/1.3 隧道，握手后仅在首包带一段 56 字节 SHA-224 哈希密码，验证失败就直接回落到后端真实网站。Trojan 的吞吐开销比 VMess + WS + TLS 低，但原生不支持普通 HTTP/WS CDN。"
  - question: "为什么现在强烈不建议再使用 SSR 协议？"
    answer: "ShadowsocksR（SSR）自 2017 年后就失去了官方维护，其主流配置停留在 rc4-md5、aes-256-cfb 等缺乏完整性校验的旧式流加密，极易遭受重放与篡改探测；它的混淆插件（如 http_simple、tls1.2_ticket_auth）只是模板拼接的假报文头，在现代深度包检测下反而像黑夜里的手电筒。加上 sing-box、Xray-core 等新内核已彻底剔除 SSR，继续死守只会同时面临断流和安全漏洞。"
  - question: "普通用户挑机场时，协议和线路哪个更决定网速？"
    answer: "线路架构和入口带宽通常决定了 70% 到 80% 的实际体验。一条拥挤丢包的普通直连线路，哪怕用上最新的 VLESS + REALITY，晚高峰照样卡顿；而一条带宽充足的专线或优质中转，用成熟标准的 SS AEAD 或 Trojan 就能稳稳跑出高带宽低抖动。协议真正决定的是单核 CPU 瓶颈、弱网抗干扰能力、手机发热以及客户端会不会兼容报错。"
  - question: "为什么有些协议明明测速有延迟，打开网页却一直转圈？"
    answer: "最常见的原因有三个：一是系统时间偏差，VMess 要求 UTC 误差在 ±90 秒内，SS-2022 要求约 ±30 秒内，双系统电脑最容易踩这个坑；二是老客户端内核不兼容新协议字段（比如拿停更的 Clash for Windows 导入 VLESS 或 SS-2022 订阅）；三是 TLS 节点的 SNI、uTLS 指纹或证书校验配置异常。"
  - question: "sing-box 和 Clash（Mihomo）到底是什么关系？算新协议吗？"
    answer: "都不是单一协议，而是新一代通用代理内核（平台）。它们负责接管系统流量、跑分流规则和 DNS，再把流量封装成 SS-2022、Trojan、VMess、VLESS 或 Hysteria2 发出去。普通机场用户用基于 Mihomo 的 Clash Verge Rev 已经非常顺手；如果追求 iOS 极低内存占用、原生全平台免费客户端或软路由轻量化，sing-box 是极佳选择。"
order: 10
---

打开任何一家机场的用户后台，或者翻看一篇自建节点教程，屏幕上往往会蹦出一大堆缩写：SS、SSR、V2Ray、VMess、Trojan、VLESS、REALITY、Hysteria2、sing-box……新手看着头大，连不少用了好几年代理的老用户，也经常把“代理协议”和“代理内核”混在一起叫。

先把概念捋直，后面的选型和排错才能省一半力气。

在工程实现上，一套代理链路其实分三层：**最外层是图形壳软件**（[Clash Verge Rev](/clients/clash-verge/)、[v2rayN](/clients/v2rayn/)、[Shadowrocket](/clients/shadowrocket/)）；**中间层是干活的代理内核**（Mihomo、Xray-core、[sing-box](/protocols/sing-box/)），管 TUN 接管、DNS 解析与规则分流；**最底层才是网络线上跑的通信协议**（[Shadowsocks](/protocols/ss/)、VMess、[Trojan](/protocols/trojan/)、[VLESS](/protocols/vless/)），决定数据怎么加密、怎么伪装、怎么发出。

分清这三层，就能明白“用 sing-box 跑 SS-2022”或“用 Clash Verge Rev 跑 VLESS + REALITY”只是内核与协议的搭配，并非互相冲突。

## 一、代理协议是怎么演进到今天的？

代理协议的迭代，本质上是“数据包长得像什么”的攻防史：

### 第一代：把流量变成彻底的乱码（早期 SS 与 SSR）

2012 年诞生的 [Shadowsocks（SS）](/protocols/ss/) 抛弃了传统 VPN/SSH 明显的握手头，把目标地址和业务数据直接对称加密成随机字节流。但早期 `rc4-md5`、`aes-256-cfb` 属于无认证流加密，容易遭篡改与重放探测；而且检测设备很快发现，正常流量开头都有规整协议头，唯独高熵值全随机流成了显眼靶子。[ShadowsocksR（SSR）](/protocols/ssr/) 试图外挂混淆插件拼接假 HTTP/TLS 头，2017 年停更后反而成为特征靶标。原版 SS 则升级到带完整性校验的 AEAD，并演进到带时间戳防重放和单端口多用户的 **SS-2022**，在专线和中转机场里依然是主力。

### 第二代：藏进全网最大的合法流量里（V2Ray 与 Trojan）

既然自造随机流在公网直连容易挨打，工程师转向把流量藏进 443 端口的标准 HTTPS（TLS）：

- **[V2Ray（VMess）](/protocols/v2ray/)** 走模块化路线：先用 VMess 做 UUID 认证和加密，再换 WebSocket（WS）或 gRPC 传输层，最外层包标准 TLS，不仅像网页访问，还能穿透 Cloudflare 等 CDN 隐藏源站 IP。
- **[Trojan](/protocols/trojan/)** 嫌 VMess 套 TLS 重复加密浪费算力，直接裸跑在标准 TLS 1.2/1.3 隧道内，握手后只在首包发 56 字节 SHA-224 密码哈希。遇到非法探测直接回落（Fallback）到后端 Nginx 网站，对外和正常 HTTPS 站点毫无区别。

### 第三代：干掉冗余加密与套娃指纹，统一内核（VLESS / REALITY 与 sing-box）

公网直连对抗细化到字节级后，标准 TLS 代理暴露出 **TLS-in-TLS（TLS 套娃）特征**——在代理 TLS 里访问 HTTPS 网站时，内层 TLS 握手包的长度与交互节奏仍会透出来；此外“机房 IP + 冷门域名 + 免费证书”本身也容易被风控盯上。

XTLS 社区由此推出 **[VLESS + XTLS Vision + REALITY](/protocols/vless/)**：VLESS 砍掉内置加密与时间戳；Vision 精准打散内层 TLS 握手包长度后直接零拷贝直通；REALITY 连域名和证书都省了，直接借用海外大站真实证书，探测流量直接透传给大站。客户端侧，**[sing-box](/protocols/sing-box/)** 与 **Mihomo（Clash Meta）** 把上述全协议及 Hysteria2/TUIC 收编进单一高性能内核，终结了多软件割裂时代。

## 二、主流代理协议与平台核心维度横向对比

先把市面上最常遇到的 7 种协议/平台拉到同一张表里对齐，免得在看参数时迷糊：

| 协议 / 平台 | 技术层级 | 核心加密与认证方式 | 握手往返（RTT） | 时间同步要求 | 是否支持套 CDN | 典型适用场景 | 维护状态 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **SS (AEAD)** | 传输协议 | AES-GCM / ChaCha20-Poly1305 | 0-RTT（首包即发数据） | 无强制要求 | 不支持 | IEPL/IPLC 专线、国内 BGP 中转主力 | 稳定维护 |
| **SS-2022 (SIP022)** | 传输协议 | BLAKE3 派生 + AEAD + EIH | 0-RTT（首包即发数据） | 严格（约 ±30 秒） | 不支持 | 新一代高并发专线/中转机场主力 | 活跃 |
| **SSR** | 传输协议 | 旧式流加密 + 混淆插件 | 0-RTT | 无强制要求 | 不支持 | 仅存历史遗留节点，应尽快淘汰 | 已停止维护 |
| **V2Ray (VMess)** | 平台 / 协议 | UUID + VMess AEAD + 可选 TLS | TCP 0-RTT / WS+TLS 2–3 RTT | 严格（±90 秒） | WS / gRPC 完美支持 | CDN 救活被墙 IP、严格企业网穿透 | 维护中 |
| **Trojan** | 传输协议 | 标准 TLS 1.2/1.3 + SHA-224 密码 | 1–2 RTT（TLS 握手） | 证书有效期内即可 | 原生不支持 | 直连节点、高稳中转机场主力 | 稳定成熟 |
| **VLESS + Vision + REALITY** | 传输协议 | UUID + X25519 公私钥 + 借用大站 TLS | 1–2 RTT（TLS 1.3） | 仅影响常规校验 | REALITY 不支持 | 公网直连自建、高抗封锁备用 | 极度活跃 |
| **sing-box** | 通用代理内核 | 统一集成上述全部现代协议 + Hy2/TUIC | 取决于所选出站协议 | 取决于所选出站协议 | 取决于出站协议 | 跨平台客户端统一内核、低内存软路由 | 极度活跃 |

看这张表时要抓一个重点：**没有任何一种协议在所有指标上都是满分**。SS-2022 握手最快、开销最低，但它没法过 Cloudflare CDN；VMess + WS + TLS 能过 CDN、能钻只放行 443 端口的公司内网，但多了一层加密和 WebSocket 封包，首包延迟和 CPU 占用就上去了；VLESS + REALITY 直连隐蔽性拉满，但在本身就走物理专线的机场里，它和 SS-2022 的体验差距微乎其微。

## 三、数据包开销、MTU 损耗与不同硬件上的真实吞吐

很多人看协议评测只看“跑测速能跑多少 Mbps”，却忽略了协议封包本身吃掉的字节开销和 CPU 算力。在千兆光纤、软路由和老旧手机上，这部分差异会被直接放大。

### 1. 每一层封装到底多加了多少字节？

以太网标准 MTU（最大传输单元）通常是 1500 字节，扣掉 20 字节 IPv4 头和 20 字节 TCP 头，单包最多装 1460 字节有效载荷（MSS）。代理协议在把你的数据发出去之前，都要给它穿“外套”：

- **Shadowsocks AEAD / SS-2022**：按数据块（Chunk）切分，每个数据块最多 16KB（0x3FFF 字节），头部带 2 字节加密长度 + 16 字节长度认证标签，尾部带 16 字节载荷认证标签，等于每 16KB 数据只多出 **34 字节** 开销（外加连接建立时的一次性盐值/头部几十字节）。有效载荷占比超过 **99.7%**，几乎等于贴着裸 TCP 线速在跑。
- **Trojan**：连接建立时有几 KB 的 TLS 证书链握手开销，握手完成后进入 TLS 1.3 记录层传输。每条 TLS 记录（最大 16KB）只增加约 **22 字节**（5 字节记录头 + 1 字节内容类型 + 16 字节 AEAD Tag）。因为 Trojan 不做内层二次加密，长连接下载大文件时的带宽损耗同样不到 **0.3%**。
- **VLESS + XTLS Vision + REALITY**：前几个包为了打散 TLS-in-TLS 特征会主动填充几百字节的 Padding；一旦内层进入 TLS 1.3 加密流，Vision 进入直通模式，省掉了外层重复加解密，大文件吞吐效率和 CPU 占用率甚至能反超普通 Trojan。
- **VMess + WebSocket + TLS**：这可能是主流协议里“外套穿得最厚”的组合。业务数据先经过 VMess 分块加密（每块多出长度和 16 字节 Tag），再套上 WebSocket 帧头（2–14 字节，客户端发往服务端还必须按 RFC 6455 标准做 4 字节 Masking 掩码异或运算），最外面再包一层 TLS 记录头和认证标签。虽然单看字节占比也就多消耗 1%–3%，但在高频小包场景（比如刷推特图片流、网页并发几十个小 API、SSH 敲命令）下，双重加解密加上 WS 掩码计算的 CPU 开销会非常明显。

### 2. 硬件指令集怎么左右协议速度？

把协议放在不同设备上跑，瓶颈完全不一样。下表是我们在常见硬件平台上总结出的工程经验：

| 设备类型 | 典型芯片 / 架构 | AES 硬件加速 | 推荐优先协议与加密算法 | 容易踩坑的瓶颈点 |
| :--- | :--- | :--- | :--- | :--- |
| **现代桌面电脑** | Intel / AMD x86_64、Apple M 系列 | 完整支持（AES-NI / ARMv8 Crypto） | SS-2022 (`aes-128-gcm`)、Trojan、VLESS-REALITY | 算力极度过剩，瓶颈通常在机场线路而非协议 |
| **中高端智能手机** | 骁龙 8 系、天玑旗舰、Apple A 系列 | 完整支持 | SS-2022、Trojan、VLESS-REALITY | 瓶颈不在峰值速率，而在后台续航、发热与弱网切网 |
| **入门级硬路由 / 旧软路由** | MT7621 (MIPS)、早期 ARMv7 盒子 | **无 AES 硬件加速** | SS (`chacha20-ietf-poly1305`)、SS-2022 (`chacha20`) | 跑 `aes-256-gcm` 或 VMess+WS+TLS 容易单核 100%，速度卡在 30–80 Mbps |
| **现代 ARM 软路由** | RK3568、RPi 5、N100 小主机 | 完整支持 | 全协议通吃，推荐 sing-box / Mihomo + SRS/MRS 规则 | 内存小于 256MB 时别加载全量 `geosite.dat`，改用二进制规则集 |

一条立竿见影的实操经验：**只要你的设备没有 AES 硬件加速（比如老路由器或百元安卓备用机），遇到可选加密算法时果断挑 `chacha20-ietf-poly1305` 或 `2022-blake3-chacha20-poly1305`**。ChaCha20 是专门为纯软件算力设计的流密码，在无 AES 指令集的 CPU 上，吞吐量往往能比 AES-GCM 高出 2 到 4 倍。

## 四、手机端续航、发热与弱网切换的真实影响

桌面电脑插着电，代理多耗 2% 的 CPU 你根本感觉不到；但手机揣在兜里全天挂着代理，协议和内核选得不对，下午四点电量就见底，手机背面还温热。

影响手机耗电的，其实并不是“传输 1GB 数据多算了几次加密”，而是下面四个常被忽略的细节：

1. **握手次数与 CPU 唤醒频率（Wakelock）**：手机从 Wi-Fi 切到 5G 或进电梯重连时，SS/SS-2022 这类 0-RTT 协议 TCP 建连后立刻发数据；而 TLS + WS 协议每次重连都要多跑 2–3 个 RTT 的非对称密钥交换与证书校验，信号忽明忽暗时反复唤醒基带和 CPU，电量掉得很快。
2. **双重加密导致的持续发热**：看 4K 视频或同步相册时，`VMess + WS + TLS` 要做两遍加解密加 WS 掩码计算；换用 **SS-2022**、**Trojan** 或带 **Vision** 的 **VLESS**，高码率播放时的机身温升明显更低。
3. **UDP / QUIC 协议的“双刃剑”**：Hysteria2、TUIC 在高铁或晚高峰 5%–15% 丢包环境下体验极佳，但为保住运营商 NAT 映射需要高频心跳，手机基带对高频 UDP 小包节能不如 TCP。**日常信号好时用 SS/Trojan/VLESS 更省电，丢包严重时再切 Hysteria2 救场**。
4. **分流规则越臃肿，后台越易被杀**：iOS 对 VPN 扩展进程内存卡得极严，塞入几万条明文规则极易触发 OOM 断网。移动端应优先启用 [sing-box](/protocols/sing-box/) 的 `.srs` 或 Mihomo 的 `.mrs` 二进制规则集。

## 五、TLS 指纹、uTLS 与 TLS-in-TLS 破局逻辑

很多自建直连玩家明明用了 443 端口、正经域名和正规证书，节点却撑不过几天，根源往往在 **TLS 握手指纹** 和 **套娃特征**。

浏览器（Chrome、Safari）和代理底层库（Go `crypto/tls`）发出的第一个明文包 **ClientHello**，其 TLS 版本、加密套件顺序、扩展列表和 ALPN 组合算出的哈希就是 **JA3 / JA4 指纹**。全网 443 端口流量绝大部分是浏览器指纹，如果一台海外冷门 IP 每天收到的全是 Go 标准库指纹的大流量长连接，不用解密就能精准标记。**uTLS** 正是把 ClientHello 字节级模拟成 Chrome/Safari/Firefox；因此配 [Trojan](/protocols/trojan/)、[V2Ray (WS+TLS)](/protocols/v2ray/) 或 [VLESS + REALITY](/protocols/vless/) 时，公网直连务必将 `client-fingerprint` 设为 `chrome` 或 `randomized`。

即便外层伪装成 Chrome，隧道内访问 HTTPS 网站仍会产生“外层 TLS 握手 + 内层 TLS 握手”紧挨着的数据包长度序列（**TLS-in-TLS**）。XTLS Vision 的破局点在于：只对内层 TLS 握手阶段那几个特征最明显的包做随机填充与拆包，确认内层进入稳定加密流后立刻停止填充并直通转发，兼顾隐蔽与吞吐。

## 六、时间同步深坑指南：测速正常却打不开网页的头号元凶

在所有协议排障记录里，**设备系统时间不准** 排得进前三，而且新手最容易被它骗过去。

为什么会骗人？因为客户端的“延迟测速（TCP Ping）”往往只是测了一下到服务器端口的三次握手耗时，或者在部分实现里没走完整的协议鉴权，所以界面上依然会给你显示一个漂漂亮亮的 `45ms` 绿色延迟——可你一打开浏览器，网页就是无限转圈。

不同协议对系统时间的敏感度完全不同：

- **V2Ray（VMess）**：最严格的一档。VMess 要求客户端与服务端的 **UTC 绝对时间误差必须在 ±90 秒以内**。哪怕你的时区设错了（比如电脑显示北京时间 14:00，但系统实际认为这是 UTC+0 的 14:00），底层算出来的 UTC 时间戳就会差出整整 8 小时，服务端直接静默丢弃连接。
- **Shadowsocks-2022（SIP022）**：比 VMess 更严苛，协议规范要求时间戳误差窗口在 **±30 秒左右**。超出 30 秒，数据包会被直接判定为过期重放包而扔掉。
- **Trojan 与 VLESS**：协议层本身不校验秒级时间戳，所以慢了三五分钟照样能连。但如果你用的是老主板电池没电，电脑日期重置回 2019 年，或者跳到了 2030 年，标准 TLS 证书有效期校验依然会报错拦截。

### 哪些场景最容易触发时间偏移？

1. **Windows + Linux / macOS 双系统电脑**：Linux/macOS 默认把主板硬件时钟（RTC）当成 UTC 时间存，Windows 默认当成本地时间存，切一次系统时间直接差 8 小时。
2. **休眠很久的虚拟机、WSL2 或软路由**：很多廉价 ARM 软路由主板根本没有纽扣电池，断电重启后如果 NTP 校时服务器被代理规则拦截了，系统时间就会一直停留在固件编译日期，导致所有 VMess 和 SS-2022 节点集体罢工。
3. **手动改过手机时间玩单机游戏**：玩完忘了改回“自动设置日期与时间”，结果整个梯子断流。

排查口诀很简单：**只要遇到“测速通、节点全正常、唯独网页打不开”，第一时间去系统设置里点一下“立即同步时间”，或者在命令行核对 `date -u`（UTC 时间）是不是和标准北京时间减 8 小时一致**。更多连通性排错步骤，可以直接对照 [节点无法连接排障指南](/troubleshooting/connection-failed/) 逐项核查。

## 七、高频选型实战：不同线路与场景到底怎么配？

讲完底层原理，落回大家最关心的实际问题：**SS 和 V2Ray 哪个好？Trojan 和 V2Ray 区别在哪？我该怎么选？**

记住一条铁律：**先看底层线路架构，再挑协议**。线路类型本身怎么选，建议结合 [线路类型科普与选择指南](/tutorials/line-selection/) 一起看，这里直接给出工程匹配矩阵：

| 你的底层网络 / 机场线路架构 | 首选协议 | 次选协议 | 为什么这么选（避坑核心） |
| :--- | :--- | :--- | :--- |
| **[IEPL](/lines/iepl/) / [IPLC](/lines/iplc/) 专线机场** | **SS-2022** / **SS (AEAD)** | **Trojan** | 跨境段走内网物理专线，不经过公网 DPI。选 SS 省掉多余 TLS 握手，延迟最低、吞吐最满、手机最省电 |
| **国内 [BGP 中转](/lines/transit/) 机场** | **SS (AEAD/2022)** 或 **Trojan** | **VMess + TCP** | 入口到中转走国内公网。若当地运营商对未知高熵流有 QoS 限速，优先切 Trojan（走 443 标准 TLS）避开限速 |
| **海外 VPS [公网直连](/lines/direct/) 自建** | **VLESS + Vision + REALITY** | **Trojan + uTLS** | 免买域名与证书，直接借用大站真实指纹，且 Vision 根治 TLS-in-TLS；若已有正规域名和建站需求，Trojan 依然很稳 |
| **被封 IP 救活 / 必须套 CDN** | **VMess + WS/gRPC + TLS** | **VLESS + WS/gRPC + TLS** | 只有基于 HTTP/WebSocket/gRPC 的传输层才能顺畅穿过 Cloudflare 等 CDN 边缘节点，原生 Trojan 与 REALITY 不行 |
| **校园网 / 严格企业内网（仅放行 80/443）** | **Trojan (443)** 或 **VLESS-REALITY (443)** | **VMess + WS + TLS (443)** | 避开非标端口被局域网防火墙拦截的问题；如果公司还部署了强制 HTTP 代理，WS + TLS 兼容度最高 |
| **晚高峰高丢包弱网（直连卡顿）** | **Hysteria2** / **TUIC v5**（经由 sing-box/Mihomo） | **VLESS + REALITY** | 基于 UDP/QUIC 的暴力抗丢包和拥塞控制能在 10% 丢包环境下拉回高带宽，但注意部分运营商会对 UDP 限速 |
| **老旧硬路由 / 无 AES-NI 弱 CPU 设备** | **SS (`chacha20-ietf-poly1305`)** | **SS-2022 (`chacha20`)** | 避免重型 TLS 和 AES 纯软解把单核 CPU 跑满，确保百兆以上稳定转发 |

### 再把两个最高频的问题掰开说透

**1. SS 和 V2Ray 哪个好？**  
两者根本不在同一赛道。买国内入口的专线或中转机场，SS-2022/AEAD 在延迟、峰值带宽和手机续航上几乎全面占优；面对严苛公网直连或需要借 Cloudflare CDN 救活 IP，V2Ray（WS/gRPC + TLS）才是救生艇。

**2. Trojan 和 V2Ray 区别在哪？**  
Trojan 去掉了内层加密、WS 封包和 ±90 秒校时限制，靠标准 TLS 与 Web 回落直来直去，跑直连和中转都很干脆；V2Ray（VMess）结构偏重，但能挂 WS/gRPC 传输层穿过 CDN，在极端内网穿透场景下容错率更高。

## 八、配置实战对照：同一个协议在 Mihomo 与 sing-box 里长什么样？

不管你用的是机场订阅还是自建节点，看懂配置文件里的核心字段，排障速度能快十倍。下面给出最常用的 **SS-2022、Trojan、VLESS + REALITY** 在 Mihomo（Clash Meta）YAML 与 sing-box JSON 中的最小可用写法对比（示例中的域名、UUID、密钥均为占位符，实际使用请替换为你自己的节点信息）：

### Mihomo（Clash Verge Rev / Stash）YAML 片段示例

```yaml
proxies:
  # 1. SS-2022（专线/中转主力，注意 password 为 Base64 编码的固定长度 PSK）
  - name: "HK-IEPL-SS2022"
    type: ss
    server: entry.example.com
    port: 40001
    cipher: 2022-blake3-aes-128-gcm
    password: "Base64Encoded16ByteKey=="
    udp: true

  # 2. Trojan（标准 TLS + uTLS 指纹，切勿随意开启 skip-cert-verify）
  - name: "JP-Transit-Trojan"
    type: trojan
    server: transit.example.com
    port: 443
    password: "your-strong-trojan-password"
    sni: "landing.example.com"
    client-fingerprint: chrome
    skip-cert-verify: false
    udp: true

  # 3. VLESS + XTLS Vision + REALITY（公网直连高抗封锁）
  - name: "US-Direct-REALITY"
    type: vless
    server: 203.0.113.10
    port: 443
    uuid: "b831381d-6324-4d53-ad4f-8cda48b30811"
    network: tcp
    tls: true
    udp: true
    flow: xtls-rprx-vision
    servername: "www.microsoft.com"
    client-fingerprint: chrome
    reality-opts:
      public-key: "your-x25519-public-key"
      short-id: "6ba85179e30d4fc2"
```

### sing-box JSON 出站（outbounds）片段示例

```json
{
  "outbounds": [
    {
      "type": "shadowsocks",
      "tag": "hk-ss2022",
      "server": "entry.example.com",
      "server_port": 40001,
      "method": "2022-blake3-aes-128-gcm",
      "password": "Base64Encoded16ByteKey=="
    },
    {
      "type": "vless",
      "tag": "us-reality",
      "server": "203.0.113.10",
      "server_port": 443,
      "uuid": "b831381d-6324-4d53-ad4f-8cda48b30811",
      "flow": "xtls-rprx-vision",
      "tls": {
        "enabled": true,
        "server_name": "www.microsoft.com",
        "utls": {
          "enabled": true,
          "fingerprint": "chrome"
        },
        "reality": {
          "enabled": true,
          "public_key": "your-x25519-public-key",
          "short_id": "6ba85179e30d4fc2"
        }
      }
    }
  ]
}
```

看这两段配置，你马上能抓住几个最容易填错的字段：
- **中转 Trojan 节点里的 `server` 和 `sni` 往往不是同一个地址**：`server` 填国内中转入口 IP/域名，`sni` 必须填海外落地机证书绑定的真实域名，填反了就会 TLS 握手报错。
- **VLESS + REALITY 必须同时配齐 `flow: xtls-rprx-vision`、`utls/client-fingerprint`、`public-key` 和 `short-id`**，少任何一个都可能连不上或者失去抗探测效果。
- **`udp: true` 在 Mihomo 里记得显式检查**：否则网页正常、Telegram 语音或游戏联机却连不通。

## 九、老协议与旧客户端迁移路线图

如果你现在手里还留着几年前的习惯——比如桌面还躺着粉色纸飞机 SSR、还在用早已停更的 [Clash for Windows](/clients/clash-for-windows/) 原版内核，或者机场节点里还混着 `aes-256-cfb` 这种老加密——建议花十分钟按下面这张路线图彻底升级一次：

1. **彻底淘汰 SSR 与旧式流加密 SS**：登录你当前的机场后台，先看“订阅中心”是不是已经提供了 Mihomo/Clash Meta、V2Ray 或 sing-box 订阅。绝大多数标着“SSR”的老牌面板后端其实早就升级了现代协议，只是老链接没换。如果面板里真的只有 `ssr://` 和 `rc4-md5`，别犹豫，直接换服务商。详细迁移步骤见 [SSR 停更现状与平滑迁移指南](/protocols/ssr/)。
2. **把 VMess 的 `alterId` 归零**：如果你还在用自建 V2Ray，检查服务端和客户端配置里的 `alterId` 是不是还写着 `64` 或 `16`。全部改成 `0` 以强制启用 VMess AEAD；如果准备重装服务器，干脆一步到位换到 [VLESS + REALITY](/protocols/vless/) 或 [Trojan](/protocols/trojan/)。
3. **升级老旧客户端内核**：停更的原版 Clash 内核不支持 SS-2022、VLESS、REALITY 和 Hysteria2，很多用户以为“机场订阅坏了、节点全空”，其实只是客户端太老读不懂新字段。Windows/macOS/Linux 直接换到 [Clash Verge Rev](/clients/clash-verge/) 或 [v2rayN](/clients/v2rayn/)；Android 换到 [v2rayNG](/clients/v2rayng/)、[Clash Meta (Mihomo)](/clients/clash-meta/) 系客户端或 [sing-box 客户端](/clients/sing-box/)；iOS 更新 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/) 或 [Quantumult X](/clients/quantumult-x/) 到最新版本。
4. **卸载旧软件前先关系统代理**：尤其是老版 SSR 和老版 Clash for Windows，卸载前一定要把“系统代理”开关关掉，不然残留的 `127.0.0.1:7890` 或 `1080` 会让浏览器彻底断网。

## 十、全平台客户端与代理内核兼容矩阵

选协议不能脱离客户端谈，下表汇总了当前全平台主力工具的底层内核与协议覆盖情况（更完整的版本细节可查阅 [客户端协议兼容性指南](/tutorials/client-compatibility/)，按平台挑选软件可直达 [Windows](/clients/windows/)、[macOS](/clients/mac/)、[Android](/clients/android/)、[iOS](/clients/ios/)、[Linux](/clients/linux/) 专题页）：

| 客户端软件 | 适用平台 | 底层核心内核 | SS (AEAD) | SS-2022 | SSR | VMess | Trojan | VLESS + REALITY | Hysteria2 / TUIC |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **[Clash Verge Rev](/clients/clash-verge/)** | Win / macOS / Linux | Mihomo (Clash Meta) | 完整支持 | 完整支持 | 仅兼容模式 | 完整支持 | 完整支持 | 完整支持 | 完整支持 |
| **[v2rayN](/clients/v2rayn/)** | Win / macOS / Linux | Xray-core / sing-box | 完整支持 | 完整支持 | 不建议 | 完整支持 | 完整支持 | 完整支持（最快跟进） | 经 sing-box 完整支持 |
| **[v2rayNG](/clients/v2rayng/)** | Android | Xray-core | 完整支持 | 完整支持 | 不支持 | 完整支持 | 完整支持 | 完整支持 | 支持（需新版） |
| **[sing-box 客户端](/clients/sing-box/)** | 全平台（SFA/SFI/SFM） | sing-box | 完整支持 | 完整支持 | **已移除** | 完整支持 | 完整支持 | 完整支持 | 完整支持 |
| **[Shadowrocket](/clients/shadowrocket/)** | iOS / iPadOS | 自研闭源内核 | 完整支持 | 完整支持 | 遗留支持 | 完整支持 | 完整支持 | 完整支持 | 完整支持 |
| **[Stash](/clients/stash/)** | iOS / macOS | Clash 兼容内核 | 完整支持 | 完整支持 | 遗留支持 | 完整支持 | 完整支持 | 完整支持 | 完整支持 |
| **[Quantumult X](/clients/quantumult-x/)** | iOS / iPadOS | 自研闭源内核 | 完整支持 | 部分/需新版 | 遗留支持 | 完整支持 | 完整支持 | 支持（跟进较慢） | 有限支持 |
| **老版 [Clash for Windows](/clients/clash-for-windows/)** | Win / macOS（已停更） | 原版 Clash Premium | 支持 | **不支持** | 遗留支持 | 支持 | 支持 | **不支持** | **不支持** |

从表里能清楚看到一个趋势：**只要你的主力客户端底层是 Mihomo、Xray-core 或 sing-box，或者 iOS 端用新版 Shadowrocket/Stash，今天市面上 99% 的机场订阅你都能直接接住**。如果导入订阅遇到报错或节点缺失，可以顺手对照 [订阅导入教程](/tutorials/subscription-import/) 和 [订阅更新失败排障](/troubleshooting/subscription-failed/) 快速定位是订阅格式问题还是内核版本问题。

## 十一、选购机场时，怎么核验服务商的真实协议？

最后提醒一句很实在的话：**买机场时，别光看宣传文案写了哪些炫酷的协议名词，更不要盲目迷信某一种协议**。宣传页写十种协议，不如晚高峰给你一条不丢包的稳定线路实在。

如果你正在横向挑选服务商，可以先看 [2026 机场排行榜](/airport-ranking/) 和 [机场推荐与选购指南](/airport-recommend/) 了解整体梯队，再逐一翻阅各家品牌的核验档案与深度测评，例如 [光年梯测评](/reviews/guangnianti/)、[极连云测评](/reviews/jilianyun/)、[快狸测评](/reviews/kuaili/)、[速界测评](/reviews/sujie/)、[边缘节点测评](/reviews/bianyuan-jiedian/) 以及 [可信云测评](/reviews/kexinyun/)，重点核对当期套餐流量、计费周期、优惠政策与客户端适配说明。

拿到任何一家机场的订阅后，自己花 30 秒做一次协议体检比看任何广告都靠谱：

1. **打开客户端的节点编辑/配置文件预览**：看清每个节点真实的 `type`（是 `ss`、`trojan`、`vmess` 还是 `vless`）以及 `cipher`/`security` 字段。
2. **排查三大红线**：有没有落后的流加密（`rc4-md5`、`aes-256-cfb`）？TLS 节点是不是强制写了 `skip-cert-verify: true`？VMess 节点是不是还在用 `alterId: 64`？只要这三条都没踩中，协议安全性就过关了。
3. **结合实际节点测速和晚高峰油管 4K 缓冲做最终判断**：具体怎么筛出低抖动、高解锁的优质节点，可以接着看 [节点选择与测速指南](/tutorials/node-selection/)。

把协议原理摸透，不是为了在群里和人争论哪种协议最高级，而是为了在遇到节点连不上、手机发烫、路由器跑不满速、订阅导入空白时，能一眼看穿问题出在哪一层，三分钟搞定收工。
