---
title: "SS 协议（Shadowsocks）深度解析：从 AEAD 到 SS-2022，为什么专线机场仍将它作为主力？"
seoTitle: "SS机场与Shadowsocks协议解析：AEAD与SS-2022原理解读｜机场地图"
description: "从工程视角拆解 Shadowsocks（SS）协议的零握手转发架构、AEAD 与 Shadowsocks-2022（SIP022）字节级开销、手机续航发热表现、±30 秒时间同步避坑、Mihomo/sing-box 配置示例以及老旧流加密迁移路线。"
slug: "protocols-ss"
permalink: "/protocols/ss/"
category: "protocols"
categoryLabel: "代理协议"
pageType: "topic"
primaryKeyword: "SS机场"
secondaryKeywords: ["Shadowsocks协议", "SS-2022", "AEAD加密", "SS节点安全吗", "SS和V2Ray区别", "SIP022"]
directAnswer: "Shadowsocks（SS）早已不是十年前的无认证流加密协议。经过 AEAD（AES-GCM / ChaCha20-Poly1305）升级与 Shadowsocks-2022（SIP022）规范重构后，现代 SS 具备完整的数据包防篡改认证、±30 秒时间戳防重放与单端口多用户扩展头（EIH）。在配备国内 BGP 中转或 IEPL/IPLC 专线的现代 SS 机场中，SS 凭借 0-RTT 首包响应、超过 99.7% 的有效载荷占比以及极低的移动端发热，依然是高带宽主力协议之一。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: true
popular: true
tags: ["Shadowsocks", "SS机场", "AEAD", "SS-2022", "代理协议"]
relatedPaths: ["/protocols/", "/protocols/ssr/", "/protocols/v2ray/", "/protocols/trojan/", "/clients/clash-verge/", "/tutorials/client-compatibility/"]
references: ["Shadowsocks Official Specification (SIP002 / SIP004 / SIP007 AEAD Ciphers)", "Shadowsocks 2022 Edition Protocol Specification (SIP022)", "shadowsocks-rust 官方仓库与实现文档", "Mihomo (Clash Meta) 与 sing-box Shadowsocks 协议文档"]
faqs:
  - question: "现在用 SS 机场还安全吗？会不会一连就被封？"
    answer: "取决于两个前提：第一，加密方式必须是 AEAD（如 aes-128-gcm、chacha20-ietf-poly1305）或 SS-2022（如 2022-blake3-aes-128-gcm），绝不能是早已淘汰的 rc4-md5 或 aes-256-cfb；第二，线路架构应为国内 BGP 中转或 IEPL/IPLC 专线。在这种架构下，SS 的安全性与抗干扰表现都很扎实；真正容易被封的是直接公网裸连海外服务器的传统 SS。"
  - question: "SS-2022 和普通 SS（AEAD）到底差在哪里？"
    answer: "SS-2022（SIP022）是对传统 SS 的彻底重构：首先引入了固定结构头部与 ±30 秒时间戳校验，服务端不再需要靠海量内存缓存历史盐值来防重放；其次加入可扩展身份头（EIH），让单端口多用户机场无需遍历试密，CPU 损耗暴跌；最后加入了首包随机填充与规范化 UDP 会话机制，游戏与语音转发比旧版 AEAD 更稳。"
  - question: "为什么很多高端专线机场依然主推 SS，而不是全换 VLESS？"
    answer: "在 IEPL/IPLC 专线或优质中转架构中，跨境段流量跑在运营商内网专线或加密隧道内，不直接面对国际出口的深度包检测。既然不需要为了过审而额外叠加 TLS 握手和伪装层，SS 省下的每一轮握手 RTT 和每一点加解密开销，都能直接转化成更快的网页首屏加载、更高的千兆跑满率以及更低的手机发热量。"
  - question: "aes-128-gcm 和 chacha20-ietf-poly1305 怎么选？"
    answer: "两者安全强度在日常代理场景下完全够用，核心看设备 CPU 指令集。现代 Intel/AMD 电脑、Apple Silicon Mac 和主流中高端手机都自带 AES 硬件指令集，选 aes-128-gcm 或 2022-blake3-aes-128-gcm 吞吐最高；老旧硬路由（如 MT7621）或入门级 ARM 盒子没有 AES 硬件加速，选 chacha20-ietf-poly1305 速度往往快出两三倍。"
  - question: "SS-2022 节点测速有延迟，但网页打不开怎么回事？"
    answer: "最常见的原因有两个：一是你的客户端内核太老（比如停更的原版 Clash for Windows），压根不认识 2022-blake3-* 加密方式；二是设备系统 UTC 时间与标准时间偏差超过 30 秒，触发了 SS-2022 的防重放丢弃机制。先升级到 Clash Verge Rev / v2rayN / 新版 Shadowrocket，再在系统设置里重新同步网络时间。"
  - question: "SS-2022 的密码为什么是一串长长的 Base64 字符，自己随便写个密码行不行？"
    answer: "不行。传统 SS 允许任意字符串并通过 MD5 派生密钥，而 SS-2022 规范强制要求预共享密钥（PSK）必须严格匹配加密算法长度（128 位算法需要 16 字节原始随机字节的 Base64 编码，256 位需要 32 字节）。如果是多用户 EIH 模式，还会用冒号拼接服务端密钥与用户密钥，长度或格式不对会直接报配置错误。"
order: 20
---

在代理协议几乎每年都有新名词冒头的今天，不少人看到“Shadowsocks（SS）”三个字，第一反应就是“这都 2012 年的老古董了，现在用是不是不安全、容易被封？”

可只要你真正打开几家口碑不错的中转或专线机场节点列表，就会发现一个很有意思的事实：**SS 协议依然稳稳占据着主力席位，甚至越来越多前沿机场正在把旧版 AEAD 升级到 Shadowsocks-2022**。

这并不是机场偷懒不愿换新协议，而是工程权衡后的理性选择。今天的 SS 早已脱胎换骨，搞清楚它的三代演进、字节级封包开销、移动端续航优势以及它到底怕什么、不怕什么，你才能准确判断什么时候该把 SS 当主力，什么时候该果断绕开。

## 一、Shadowsocks 在网络线上到底是怎么干活的？

把所有术语扒光，Shadowsocks 的核心架构只有极简的三步，没有任何花哨的多轮协商：

1. **本地端接管（Local）**：你设备上的代理客户端（比如 [Clash Verge Rev](/clients/clash-verge/) 或 [v2rayN](/clients/v2rayn/)）在本地开启监听端口或 TUN 虚拟网卡，拦截浏览器发出的访问请求（例如访问 `www.google.com:443`）。
2. **首包直发（0-RTT 加密转发）**：客户端直接把目标地址（SOCKS5 地址格式，含域名/IP 和端口）拼接在真实业务数据的最前面，用预共享密钥（PSK）和本次连接随机生成的盐值（Salt）派生出一次性子密钥，加密后直接顺着 TCP 或 UDP 发给远端服务器。
3. **服务端拆包代发（Server）**：远端服务端收到第一个加密数据包后，先提取盐值、派生子密钥并解密出目标地址，立即向目标网站发起真实连接，再把对方返回的数据加密回传给你。

注意这里最关键的工程特性：**零额外握手（0-RTT）**。客户端和 SS 服务端之间只要走完系统底层的 TCP 三次握手，第一个发出去的载荷包里就已经带着目标域名和你的 HTTP/TLS 请求了。对比需要额外跑 1–2 轮 TLS 握手的 [Trojan](/protocols/trojan/)，或者还要再叠加一轮 WebSocket Upgrade 握手的 [V2Ray（VMess+WS+TLS）](/protocols/v2ray/)，SS 在频繁建立短连接（比如刷网页、加载几十个并发小图和 API 接口）时，天生的首包响应延迟就低一截。

## 二、从流加密到 AEAD，再到 SS-2022 的三次代际跃迁

把所有 SS 混为一谈，是网络上关于“SS 安不安全”争论不休的根源。实际上，三代 SS 在密码学安全性与抗探测能力上天差地别：

### 第一代：传统流加密（已彻底淘汰，见了就绕道）

早年间的 `rc4-md5`、`aes-256-cfb`、`aes-128-ctr`、`chacha20` 都属于单纯的流加密。它们只管把明文打乱成密文，**完全不校验数据包在半路有没有被人改过**。

这就留了一个致命漏洞：审查设备可以截获你发给服务器的一个加密包，故意改掉里面的某几个字节再重放给服务器，然后观察服务器是立刻断开 TCP 连接、还是卡住超时。通过这种“主动探测 + 比特翻转”测试，当年只需几秒钟就能把公网裸连的流加密 SS 服务端揪出来。如今所有正规内核都已默认废弃流加密。

### 第二代：AEAD 认证加密（当前普及度最高的主力）

为了根治无完整性校验的硬伤，Shadowsocks 社区通过 SIP004/SIP007 规范全面转向 **AEAD（带关联数据的认证加密）**，核心算法就三个：`aes-128-gcm`、`aes-256-gcm`、`chacha20-ietf-poly1305`。

AEAD 干了两件漂亮的事：
- **每个数据块强制带认证标签（16 字节 Tag）**：哪怕密文在路上被篡改了 1 个比特，服务端在解密校验阶段就会瞬间识破，直接静默丢弃或按规范关闭，彻底堵死了比特翻转探测。
- **一连接一盐值、一连接一子密钥**：不再拿静态密码直接加密全流量，而是每次建连都生成一个随机盐值（Salt），通过 HKDF-SHA1 派生出本次连接专属的 Subkey。服务端还会维护一个盐值布隆过滤器，如果有人把抓下来的历史数据包原样重放一遍，撞上已用过的 Salt 就会被直接拒之门外。

### 第三代：Shadowsocks-2022（SIP022 现代重构）

经典 AEAD 已经很安全，但面对大型机场数万并发用户与新一代流量长度分析，旧规范的三个工程瓶颈越来越刺眼：
1. **防重放吃内存**：因为协议里没有时间戳，服务端只能把过去所有连接用过的 Salt 一直攒在内存过滤器里，跑久了内存飙升，重启后过滤器清空又会出现短暂的重放窗口。
2. **单端口多用户极其费 CPU**：传统 SS 头部里没有用户 ID 字段。如果机场想让 5000 个用户共用同一个端口，服务端收到新连接后只能拿这 5000 个人的密码挨个试着解密，CPU 直接被无效试密吃干抹净。
3. **首包长度固定且 UDP 规范简陋**：老版 AEAD 没有官方标准的填充机制，UDP 转发也没有会话状态概念，高并发下容易丢包错乱。

**Shadowsocks-2022（SIP022）** 由 shadowsocks-rust、sing-box 等核心社区联合制定，把这三块短板一次补齐：
- **协议头内嵌精确时间戳（±30 秒窗口）**：服务端只需缓存最近几十秒内的盐值即可完美防重放，内存占用从几百 MB 跌到几 MB。
- **可扩展身份头（EIH）**：通过 BLAKE3 哈希派生和加密身份头，服务端收到首包就能 O(1) 常数时间直接定位是哪一位用户，单端口承载上万并发轻轻松松。
- **强制首包随机填充（Padding）**：支持 0 到 900 字节的随机长度填充，打乱明文请求头的长度统计规律。
- **全新 UDP 会话协议**：给每个 UDP 会话分配 8 字节 Session ID 和单调递增的 Packet ID，配合客户端 `udp: true`，在语音通话、游戏联机和 HTTP/3 转发上稳得多。

## 三、三代 SS 与主流现代协议横向对比

把三代 SS 放进整个协议坐标系里，对比它们和 [V2Ray（VMess）](/protocols/v2ray/)、[Trojan](/protocols/trojan/)、[VLESS + REALITY](/protocols/vless/) 的核心差异（完整全景对比可查阅 [代理协议区别总览](/protocols/)）：

| 对比维度 | 旧版 SS（流加密） | SS（AEAD） | SS-2022（SIP022） | Trojan | V2Ray（VMess+WS+TLS） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **加密与认证机制** | 无认证流加密 | AES-GCM / ChaCha20-Poly1305 | BLAKE3 + AEAD + 固定头 | 标准 TLS 1.2/1.3 | VMess AEAD + 外层 TLS |
| **防重放机制** | 无 | 服务端长期缓存 Salt | 内置 ±30 秒时间戳 + 短窗 Salt | 依赖 TLS 握手随机数 | 内置 ±90 秒时间戳 |
| **单端口多用户效率** | 差 | 极差（需遍历试密或开多端口） | 极佳（EIH 常数级索引） | 优（56 字节 SHA-224 哈希） | 中（UUID 认证计算） |
| **额外握手 RTT** | 0-RTT | 0-RTT | 0-RTT | 1–2 RTT | 2–3 RTT |
| **单块封包开销** | 极低 | 极低（约 34 字节 / 16KB） | 极低（约 34 字节 / 16KB） | 低（约 22 字节 / 16KB） | 偏高（双重加密 + WS 帧头） |
| **公网裸连抗封锁** | 极弱（已淘汰） | 弱（高熵随机流易被标记） | 中等（仍不建议长期公网裸连） | 强（标准 HTTPS + 回落） | 强（可套 Cloudflare CDN） |
| **专线 / 中转体验** | 禁用 | 极佳（经典标配） | 极佳（新一代高并发标配） | 优秀 | 略显冗余 |

## 四、字节开销、硬件吞吐与移动端续航的实测逻辑

为什么很多重度用户切回 SS-2022 之后，直觉上会觉得“网页点开更跟手，手机背面没那么烫了”？这不是玄学，算两笔工程账就明白。

### 1. 封包开销算账：每 16KB 仅多出 34 字节

在标准 TCP 传输下，SS AEAD 和 SS-2022 会把业务数据切成最大 16383 字节（约 16KB）的数据块（Chunk）：
- 块头：2 字节加密后的载荷长度 + 16 字节长度字段认证 Tag；
- 块体：实际加密后的业务载荷 + 16 字节载荷认证 Tag。

算下来，**每传输 16KB 有效数据，协议本身只额外消耗 34 字节**（约 0.21%）。哪怕你拉一条千兆宽带跑满下载，带宽几乎 99.7% 以上都花在了真正的文件数据上，既不会像某些叠加了多重隧道的方案那样触发 MTU 分片降速，也不会白白消耗机场的计费流量配额。

### 2. 加密算法与硬件 CPU 匹配表

选错加密算法，路由器速度直接腰斩。下表对应不同设备的最佳算法搭配：

| 你的终端硬件 | 是否支持 AES 硬件加速 | 首选 SS (AEAD) 算法 | 首选 SS-2022 算法 | 实测表现特征 |
| :--- | :---: | :--- | :--- | :--- |
| **Intel / AMD 桌面 PC、MacBook** | 支持（AES-NI / ARMv8） | `aes-128-gcm` | `2022-blake3-aes-128-gcm` | 单核轻松跑破数 Gbps，CPU 占用极低 |
| **主流中高端 iPhone / 安卓手机** | 支持（ARMv8 Crypto） | `aes-128-gcm` | `2022-blake3-aes-128-gcm` | 硬件加速省电，4K 播放在线视频温升低 |
| **百元硬路由 / 老旧 MIPS / ARMv7** | **不支持** | `chacha20-ietf-poly1305` | `2022-blake3-chacha20-poly1305` | 避开 AES 纯软解瓶颈，吞吐量高 2–4 倍 |
| **树莓派 5 / RK3568 / N100 软路由** | 支持 | `aes-128-gcm` | `2022-blake3-aes-128-gcm` | 跑满家宽千兆无压力，延迟抖动极小 |

注意一个细节：很多人觉得 `aes-256-gcm` 比 `aes-128-gcm` 安全一倍所以非选 256 不可。但在现代密码学工程里，128 位 AES-GCM 的抗暴力破解强度已经远远超出实用需求，而且加密轮数从 14 轮降到 10 轮，在软路由和手机上能省下约 15%–25% 的加解密算力，性价比更高。

### 3. 移动端续航与切网体验

手机在户外移动时，Wi-Fi 和 5G 频繁切换，地下车库和电梯不断丢信号重连。因为 SS 和 SS-2022 是 **0-RTT 协议**，不需要像 TLS 代理那样在每次重建连接时反复执行非对称椭圆曲线密钥交换（ECDHE）和证书链解析，CPU 唤醒时间更短，基带进入低功耗休眠态更快。再加上没有外层 TLS 套娃导致的双倍对称加密计算，长时间开着代理刷流媒体、听播客或收发即时通讯消息，SS 往往是所有主流协议里对电池最温柔的一个。

## 五、为什么专线与中转机场依然把 SS 当主力？

理解了 SS 的轻量优势，再看机场的网络架构，就能彻底打破“用 SS 的机场技术落后”这个误区。

目前市面上体验稳健的中高端机场，大多采用三段式架构（具体线路原理可见 [IEPL 专线](/lines/iepl/)、[IPLC 专线](/lines/iplc/) 与 [国内 BGP 中转](/lines/transit/) 专题）：
1. **第一段（你 → 国内入口）**：流量从你的宽带或手机 5G 发往国内某地（如广深、沪杭、京津）的 BGP 中转机，全程走国内骨干网，**根本不经过国际出口防火墙**。
2. **第二段（国内入口 → 海外落地机）**：流量通过运营商物理专线（IEPL/IPLC）或机房之间私有加密隧道跨境传输，不受公网干扰。
3. **第三段（海外落地机 → 目标网站）**：落地机解密请求并访问 Google、YouTube、ChatGPT 等海外服务。

把这三段看明白，结论就呼之欲出了：**在专线和中转架构里，你手里的客户端到国内入口这一段，本来就不需要对抗国际出口的深度包检测**。强行给每个连接套上沉重的 TLS + WebSocket，除了增加首包延迟、消耗中转机和手机 CPU 之外，几乎换不来额外收益。用 **SS（AEAD 或 SS-2022）** 直接跑在专线或优质中转上，才是把延迟压到最低、把带宽榨到最满的正解。

反过来，**什么时候绝对不要用 SS？**
如果你是自己买了一台海外 VPS 准备 **[公网直连](/lines/direct/)**（中间没有任何国内中转），哪怕用上最新的 SS-2022，也不建议把它当作长期唯一的直连主力。因为纯高熵值随机流量直接跨越国际出口，在敏感时期依然比标准 HTTPS 流量更容易被限速或阻断端口。公网直连场景请直接看 [VLESS + REALITY](/protocols/vless/) 或 [Trojan](/protocols/trojan/)。另外，国内部分宽带运营商在晚高峰对“非 80/443 端口的未知大流量”会触发轻微 QoS 限速，如果你发现某条中转 SS 节点晚高峰突然限速到 20Mbps，同机场切换到 443 端口的 Trojan 节点往往就能立刻破除限速。

## 六、SS 的外挂生态：SIP003 插件与 ShadowTLS v3 怎么搭配？

聊到公网直连场景下 SS 怕高熵随机流特征，很多老玩家会想起一个老概念：**SIP003 插件**（比如 `simple-obfs`、`v2ray-plugin`），以及近两年流行起来的 **ShadowTLS v3**。把它们的边界讲透，可以省掉大量无效折腾：

1. **`simple-obfs`（obfs-local / obfs-server）早该放弃**：它和 [SSR](/protocols/ssr/) 的混淆思路类似，都是在 SS 密文外面硬拼一段伪造的 HTTP 或 TLS 报文头。不仅项目早已停更，而且伪造报文没有真实证书链，在今天的流量检测面前毫无隐蔽性可言，反而可能因为额外封包增加断流风险。
2. **`v2ray-plugin`（WS + TLS）已被原生协议替代**：它本质上是给 SS 外面套一层 WebSocket + TLS 用来过 CDN。但在现代内核已经原生支持 [VMess + WS + TLS](/protocols/v2ray/) 和 [VLESS + WS + TLS](/protocols/vless/) 的情况下，再去给 SS 挂一个独立外部插件进程，既难维护又容易在 Android/iOS 上出现插件进程被杀的问题。
3. **ShadowTLS v3 + SS-2022（当前较有价值的组合）**：如果你非常喜欢 SS-2022 的轻量转发，又不得不在海外 VPS 上做公网直连，**ShadowTLS v3** 提供了一种类似 [REALITY](/protocols/vless/) 的思路——它在外层借用海外知名大站的真实 TLS 1.3 握手做掩护，握手完成后把内层流量无缝切给 SS-2022。不过这套组合需要客户端（如 [sing-box](/protocols/sing-box/)、Mihomo 或新版 [Shadowrocket](/clients/shadowrocket/)）同时配置 ShadowTLS 链式出站，复杂度明显高于直接跑一条现成的 VLESS + REALITY，所以普通用户和自建新手一般没必要为了用 SS 而硬套外挂。

## 七、UDP 转发、FullCone NAT 与游戏 / 语音联机实测要点

很多用户用 SS 节点看 4K 视频秒开，结果一上 Discord 语音、Telegram 通话或者 Switch / PS5 联机游戏就掉线或延迟爆表，十有八九卡在 **UDP 转发** 和 **NAT 类型** 上。

- **为什么游戏和语音离不开 UDP**：网页浏览（HTTP/1.1、HTTP/2）走 TCP，丢包会自动重传；但实时语音、视频会议和联机游戏走的是 UDP，宁可丢一两个包也不愿为了重传卡住半秒。此外，越来越多的现代网站（YouTube、Google、Cloudflare 站点）默认启用基于 UDP 的 HTTP/3（QUIC）。
- **SS 原生 UDP 与 SS-2022 的改进**：经典 SS AEAD 的 UDP 转发是无状态的，每个 UDP 数据包都要独立带上完整盐值、目标地址和认证标签，字节开销比 TCP 大得多，且高并发时服务端内存和端口映射表压力很大。**SS-2022** 专门重写了 UDP 帧格式，引入会话 ID（Session ID）和包序号（Packet ID），既防 UDP 重放，又大幅降低了服务端维持上万条 UDP 会话的开销。
- **排障时的三个开关**：要让 SS 节点顺畅跑通语音和游戏，必须同时满足三个条件：① 机场或自建服务端放行了 UDP（且落地机未屏蔽出站 UDP）；② 客户端节点配置明确开启了 `udp: true`；③ 如果玩 P2P 联机游戏，还要看机场落地机是否支持 **FullCone NAT（NAT1）**——单靠客户端协议本身无法把 Symmetric NAT 变成 FullCone。

## 八、SS-2022 的 ±30 秒时间同步深坑与常见故障排查表

传统 SS（AEAD）对设备系统时间没有要求，但升级到 **SS-2022** 后，时间同步成了一个必须记住的排障点。

SIP022 规范在请求头里写入了精确到秒的当前 UTC 时间戳，服务端默认只放行时间误差在 **±30 秒以内** 的数据包（比 [V2Ray VMess](/protocols/v2ray/) 的 ±90 秒还要严格三倍）。

最容易踩坑的三类设备：
- **Windows 与 Linux 双系统电脑**：切换系统后主板 RTC 时钟错位 8 小时，SS-2022 节点全灭。
- **没有纽扣电池的廉价 ARM 软路由 / 电视盒子**：断电重启后系统时间回到 1970 年或固件编译日期，如果路由器 NTP 对时域名又被写进了代理分流规则里，就会陷入“没时间连不上代理、连不上代理对不了时”的死循环。解决办法是把 `ntp.aliyun.com`、`cn.pool.ntp.org` 等国内 NTP 服务器明确加入直连规则。
- **虚拟机挂起恢复**：VMware / Parallels 休眠几天后唤醒，系统时钟滞后几分钟，SS-2022 立刻静默断流。

下表总结了 SS / SS-2022 日常排障中最常见的五类症状与定位手段（更系统的网络排查可查看 [节点连接失败排查指南](/troubleshooting/connection-failed/)）：

| 典型故障现象 | 最可能的原因 | 快速验证与修复动作 |
| :--- | :--- | :--- |
| **导入订阅报错或 SS-2022 节点全部消失** | 客户端内核太老（如停更的原版 Clash for Windows） | 更换为 [Clash Verge Rev](/clients/clash-verge/)、[v2rayN](/clients/v2rayn/) 或 [sing-box](/clients/sing-box/) |
| **测速有延迟，但所有网页无限转圈** | SS-2022 系统 UTC 时间偏差超过 ±30 秒 | 开启系统自动对时并手动点“立即同步”，检查双系统 RTC |
| **报错 `invalid key length` / 密码格式错误** | SS-2022 PSK 长度与加密算法位数不匹配 | 128 位算法用 16 字节 Base64，256 位用 32 字节 Base64，核对 EIH 冒号 |
| **网页和 YouTube 正常，语音/游戏连不上** | 客户端未开 `udp: true` 或机场服务端禁用了 UDP | 勾选节点 UDP 转发，若仍不通则向服务商确认是否支持 UDP |
| **晚高峰单线程死卡在 10–30 Mbps** | 当地运营商对非 443 端口未知流量限速，或旧路由器跑 AES 满载 | 路由器改用 `chacha20`；或同机场切换 443 端口 [Trojan](/protocols/trojan/) 对比 |

## 九、SS / SS-2022 配置实战示例

看懂节点配置，能帮你一眼识别机场到底给你下发的是不是现代加密，也能方便自建和排错。以下是 Mihomo（Clash Verge Rev）与 sing-box 的标准配置写法：

### Mihomo（Clash Meta）YAML 示例

```yaml
proxies:
  # 标准 SS AEAD 节点（老少通吃，几乎全客户端兼容）
  - name: "SG-Transit-SS-AEAD"
    type: ss
    server: sg-entry.example.com
    port: 30001
    cipher: aes-128-gcm
    password: "YourStrongRandomPassword"
    udp: true

  # 新一代 SS-2022 单用户 / 多用户（EIH）节点
  - name: "HK-IEPL-SS2022"
    type: ss
    server: hk-iepl.example.com
    port: 40001
    cipher: 2022-blake3-aes-128-gcm
    # 单用户为一个 16 字节 Base64 密钥；多用户 EIH 用冒号连接服务端密钥与用户密钥
    password: "Server16ByteKeyBase64==:User16ByteKeyBase64=="
    udp: true
```

### sing-box JSON 出站示例

```json
{
  "outbounds": [
    {
      "type": "shadowsocks",
      "tag": "hk-ss2022-out",
      "server": "hk-iepl.example.com",
      "server_port": 40001,
      "method": "2022-blake3-aes-128-gcm",
      "password": "Server16ByteKeyBase64==:User16ByteKeyBase64==",
      "udp_over_tcp": false
    }
  ]
}
```

配置核对要点：
- **千万别把 `password` 长度填错**：`2022-blake3-aes-128-gcm` 的每段密钥解码后必须正好是 16 字节（Base64 长度 24 字符）；`2022-blake3-aes-256-gcm` 和 `2022-blake3-chacha20-poly1305` 解码后必须正好是 32 字节（Base64 长度 44 字符）。
- **关于 `udp_over_tcp`（UoT）**：如果机场服务端专门开启了 Shadowsocks UDP-over-TCP 转发，在极端限制 UDP 的校园网或企业网里开启它，可以让语音和 DNS 查询改走 TCP 通道避免丢包；但服务端未开启时切勿乱开，否则 UDP 全断。

## 十、客户端内核兼容性与老旧版本迁移指南

传统 SS（AEAD）几乎全平台零门槛，但 **SS-2022** 必须依赖较新的代理内核。如果你导入 SS 机场订阅后出现节点丢失或 YAML 解析报错，先对照下表检查自己的客户端内核（全协议兼容明细见 [客户端协议兼容性指南](/tutorials/client-compatibility/)）：

| 客户端软件 | 平台 | 底层内核 | SS (AEAD) | SS-2022 (SIP022) | 迁移 / 使用建议 |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **[Clash Verge Rev](/clients/clash-verge/)** | Win / macOS / Linux | Mihomo | 完整支持 | 完整支持 | 桌面端主力首选，直接替代停更的老版 CFW |
| **[v2rayN](/clients/v2rayn/)** | Win / macOS / Linux | Xray-core / sing-box | 完整支持 | 完整支持 | 切换至较新版本内核即可顺畅支持 SS-2022 |
| **[Clash Meta (Mihomo)](/clients/clash-meta/) 系** | Android | Mihomo | 完整支持 | 完整支持 | 规则分流完善，适合中转/专线机场订阅 |
| **[v2rayNG](/clients/v2rayng/)** | Android | Xray-core | 完整支持 | 完整支持 | 请保持 App 为新版以兼容最新 SIP022 写法 |
| **[sing-box 客户端](/clients/sing-box/)** | 全平台 | sing-box | 完整支持 | 完整支持 | 内存极省，原生实现 SS-2022 与 EIH |
| **[Shadowrocket](/clients/shadowrocket/)** / **[Stash](/clients/stash/)** | iOS / iPadOS | 自研 / Clash 内核 | 完整支持 | 完整支持 | 务必在 App Store 更新到较新版本 |
| **老版 [Clash for Windows](/clients/clash-for-windows/)** | Win / macOS（停更） | 原版 Clash | 支持 | **不支持** | 遇到 SS-2022 会直接报错或丢节点，应立刻迁移 |

### 从旧版流加密 SS 或 SSR 迁移的三步清单

1. **检查当前节点加密方式**：在客户端打开节点详情，如果看到 `rc4-md5`、`aes-256-cfb`、`bf-cfb` 或协议标着 `ssr`，说明仍在跑不安全的旧协议。
2. **淘汰老版内核客户端**：把停更的原版 Shadowsocks-Windows、粉色纸飞机 [SSR 客户端](/protocols/ssr/) 或老版 Clash for Windows 彻底卸载（卸载前务必先关闭“系统代理”），按平台换成 [Windows](/clients/windows/)、[macOS](/clients/mac/)、[Android](/clients/android/) 或 [iOS](/clients/ios/) 专题页推荐的现代活跃客户端。
3. **导入新版订阅并核验 UDP**：重新从机场后台复制支持 Mihomo/sing-box 的新版订阅链接（操作可对照 [订阅导入教程](/tutorials/subscription-import/)），导入后确认加密字段已变为 AEAD 或 SS-2022，再测试一下语音或网页加载速度。

## 十一、选购 SS 机场时的 4 条实操避坑准则

1. **别把“SS”和“SSR”混为一谈**：名字只差一个字母，但 [SSR](/protocols/ssr/) 早已停更且与现代 SS-2022 完全不兼容。真正有技术实力的现代机场提供的是 AEAD 或 SS-2022，而不是停留在 2017 年的 SSR。
2. **区分“直连 SS”与“专线/中转 SS”**：低价直连小机场拿裸 SS 糊弄用户，敏感期动辄全灭；而配备国内入口和跨境专线的服务商，用 SS 反而是性能最优解。选型时先看线路与晚高峰稳定度，再看协议。
3. **核验多品牌后再下单**：如果你正在对比具体服务商，可以先翻阅 [2026 机场排行榜](/airport-ranking/) 与 [机场推荐指南](/airport-recommend/)，也可以逐一查看 [光年梯测评](/reviews/guangnianti/)、[极连云测评](/reviews/jilianyun/)、[快狸测评](/reviews/kuaili/)、[速界测评](/reviews/sujie/)、[边缘节点测评](/reviews/bianyuan-jiedian/) 和 [可信云测评](/reviews/kexinyun/) 的套餐、计费方式与客户端适配档案。开通试用或月付后，第一时间在客户端配置里亲自确认该机场当期实际下发的协议类型与加密算法，比任何宣传文案都可靠。
4. **关注软路由与多设备并发体验**：如果你家里打算在路由器上全局挂代理，确认机场套餐的设备限制规则，同时优先挑选提供 SS AEAD / SS-2022 的节点组，能让百元级路由器也稳稳跑出高带宽且不发烫。更多节点测速与筛选技巧，可以接着看 [节点选择实战指南](/tutorials/node-selection/)。
