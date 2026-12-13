---
title: "机场客户端指南：全平台代理软件选型、协议兼容与订阅配置总览"
seoTitle: "机场客户端指南：Windows/Mac/Android/iOS/Linux代理软件选型｜机场地图"
description: "系统梳理 Windows、macOS、Android、iOS 与 Linux 五大平台主流机场客户端，对比 Clash Verge Rev、mihomo、v2rayN、v2rayNG、Shadowrocket、Quantumult X、Stash 与 sing-box 的协议支持、分流能力、工作模式与避坑实践。"
slug: "clients"
permalink: "/clients/"
category: "clients"
categoryLabel: "客户端教程"
pageType: "topic"
primaryKeyword: "机场客户端指南"
secondaryKeywords: ["代理客户端推荐", "全平台机场客户端", "科学上网客户端选型", "订阅客户端对比", "机场软件怎么选"]
directAnswer: "选机场客户端不用盲目追新，盯住“操作系统 + 底层内核 + 订阅格式 + 分流习惯”四个维度就行。桌面端（Windows/macOS/Linux）主力首选基于 mihomo 内核的 Clash Verge Rev，偏好轻量或多内核兜底选 v2rayN；Android 首选 v2rayNG 或 Clash Meta for Android；iOS 实用入门选 Shadowrocket，苹果全家桶同步选 Stash，脚本玩家选 Quantumult X；跨平台统一配置与无桌面服务器则看 sing-box 或纯 mihomo。"
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
featured: true
popular: true
tags: ["客户端指南", "代理软件", "全平台", "订阅配置", "mihomo", "sing-box", "TUN模式"]
relatedPaths:
  - "/clients/windows/"
  - "/clients/mac/"
  - "/clients/android/"
  - "/clients/ios/"
  - "/clients/linux/"
  - "/tutorials/subscription-import/"
  - "/tutorials/client-compatibility/"
references:
  - "mihomo (Clash.Meta) 官方文档：https://wiki.metacubex.one/"
  - "sing-box 官方文档：https://sing-box.sagernet.org/"
  - "Clash Verge Rev GitHub 仓库：https://github.com/clash-verge-rev/clash-verge-rev"
  - "v2rayN GitHub 仓库：https://github.com/2dust/v2rayN"
  - "v2rayNG GitHub 仓库：https://github.com/2dust/v2rayNG"
faqs:
  - question: "同一个机场订阅可以在多台设备和不同客户端上同时使用吗？"
    answer: "大多数机场允许把同一份订阅导入电脑、手机、平板等不同客户端，只要同时在线的设备数（或 IP 数）不超过套餐规定即可。需要注意的是，不同客户端吃的订阅格式不一样：Clash 系通常认 YAML，v2rayN 和 v2rayNG 常见 Base64 节点列表，sing-box 认专用 JSON。很多机场的通用订阅会根据客户端请求时的 User-Agent 自动下发对应格式；如果导入报错，回机场后台手动复制对应软件的专属链接即可。"
  - question: "为什么老客户端导入新机场订阅后，节点全超时、列表为空或者直接解析报错？"
    answer: "八成是底层内核太老，认不出机场现在部署的新协议。比如早就停更归档的 Clash for Windows 原版、ClashX、旧版 Clash for Android，根本不支持 VLESS Reality、Hysteria2、TUIC v5 或 AnyTLS。看到节点全红或者解析失败，先看客户端版本和内置内核是不是还在维护，直接换到 mihomo、Xray-core 新版或 sing-box 体系就能解决大部分问题。"
  - question: "系统代理模式和 TUN 虚拟网卡模式到底该怎么选？"
    answer: "只用浏览器查资料、看视频、刷网页，开系统代理最省事，兼容性好、几乎不额外耗电，也不会干扰局域网设备或公司 VPN。但只要你开始用命令行终端（Git、npm、pip、curl）、Docker、Telegram、Discord 语音、游戏启动器或 Windows UWP 应用，系统代理经常管不到它们，这时再开启 TUN 模式接管底层网卡流量。"
  - question: "免费开源客户端和 iOS 端付费客户端（如 Shadowrocket、Stash）有什么本质区别？"
    answer: "桌面端和 Android 端以开源免费为主，社区迭代快、新协议跟进几乎零延迟，但缺点是各系统权限机制碎片化，偶尔要自己处理杀毒误报、Gatekeeper 放行或后台保活。iOS 受限于 App Store 规则和严格的 Network Extension 内存上限，主力工具基本是外区买断制付费软件，换来的是相对统一的交互、稳定的后台保活、桌面小组件以及成熟的规则和 iCloud 同步能力。"
  - question: "网上搜出来的“在线订阅转换”能放心用吗？"
    answer: "尽量少用，尤其是来路不明的公共免费转换站。机场订阅链接本身就相当于你的账号密码与节点凭证，一旦粘贴进第三方在线转换网站，对方服务器日志里就会留存你的订阅地址，存在被盗刷流量甚至被夹带恶意分流规则的风险。现代客户端（Clash Verge Rev、v2rayN、Shadowrocket、Stash）基本都原生支持常见订阅，真需要转换也优先用机场自带后端，或者在本地自建转换服务。"
  - question: "多台设备都装了客户端，测速延迟很低，为什么实际打开网页还是转圈？"
    answer: "测速通常只代表某一次 TCP 握手或 HTTP 204 响应耗时，不等于完整网页渲染速度。最常见的三个原因：一是本地 DNS 解析出了问题（比如 Fake-IP 缓存污染、系统开了其他加密 DNS 冲突）；二是路由模式误开成全局，导致国内图片资源和 CDN 绕路海外再折返；三是机场节点晚高峰带宽拥堵，测速小包很快，一拉大文件或高清视频就掉速。按本地代理设置、DNS、单节点切换的顺序排查最有效。"
howToSteps:
  - name: "盘点主力设备与操作系统组合"
    text: "先列出自己每天高频使用的设备（例如 Windows 台式机 + iPhone，或 MacBook + Android 手机 + Linux 开发机），尽量选配置逻辑相通的客户端体系，减少跨设备重复维护分流规则的成本。"
  - name: "核对机场后台提供的协议与订阅格式"
    text: "登录机场用户面板，确认当前套餐支持哪些客户端一键导入、提供哪种订阅格式（Clash YAML、通用 Base64、sing-box JSON），并记下同时在线设备数与流量重置规则。"
  - name: "仅从官方渠道下载活跃维护的客户端"
    text: "Windows、macOS、Linux 和 Android 客户端统一从对应项目的 GitHub Releases 或官方包管理源获取；iOS 客户端通过非中国大陆区 Apple ID 在官方 App Store 购买下载，彻底避开搜索引擎广告位与第三方汉化打包站。"
  - name: "导入订阅、配置规则模式并做首次连通验证"
    text: "粘贴订阅链接拉取节点，执行一次真实延迟测试，将路由模式固定在“规则（Rule）”或“配置（Config）”，先用浏览器分别验证国内网站直连速度与海外网站连通性。"
  - name: "按实际软件需求决定是否启用 TUN 或分应用代理"
    text: "桌面端有终端、Docker、游戏语音需求时再安装服务并开启 TUN；Android 端开启分应用代理放行银行与国产常用 App；iOS 端按需开启 On Demand 并精简规则集防止内存溢出。"
  - name: "建立订阅维护与故障排查习惯"
    text: "开启合理的定时自动更新（如每 12 或 24 小时），切勿同时运行多个代理软件争抢系统代理和端口；遇到断网先查系统代理残留、系统时间同步和节点切换，再考虑重装客户端。"
order: 1
---

身边不少朋友买完机场之后，第一反应永远是骂线路不行：同一个套餐、同一批节点，别人看 4K 秒开、写代码拉 GitHub 飞快，到自己电脑上却一会儿网页转圈、一会儿微信发不出图、一会儿终端里 `git clone` 直接超时。最后远程帮他们看一眼，十次里有七八次根本不是机场本身的问题，而是**客户端选错了、内核老掉牙了，或者系统代理与分流模式配得一团糟**。

客户端在整条链路里扮演的是“本地交通枢纽”的角色。线路再好，如果装了一个早已停更的旧软件，认不出新协议、解析不了新规则，或者把国内百度网盘、微信语音全塞进海外节点绕一大圈，体验照样稀碎。反过来，哪怕手里只是一套百元以内的入门套餐，只要客户端内核对路、分流干净、DNS 不打架，日常办公、查资料、跑 AI 工具照样顺滑得很。

这篇总览不堆砌空洞的术语，直接按老用户的实战视角，把**底层内核差异、五大平台客户端怎么挑、订阅格式背后的门道、四种工作模式的取舍、不同人群的设备搭配，以及最容易踩的坑**一次讲透。读完之后，你可以直接顺着文末的导航进入对应操作系统的专项指南。

## 一、先分清“内核”和“外壳”：别被皮肤骗了

新手选软件最容易犯的错误，是只看界面好不好看、名字熟不熟悉，却不管它肚子里装的是什么**内核（Core）**。代理软件通常拆成两层：

- **内核（Core）**：真正在后台干活的程序，负责加密解密、建立代理隧道、处理 DNS 请求、按规则表决定某条流量是直连还是走哪个节点。
- **外壳（GUI）**：套在内核外面的界面，管托盘图标、订阅管理、测速和系统代理开关。

外壳决定“好不好点”，内核决定“能不能连、稳不稳”。目前还在高频迭代、能跟上新协议的主力内核集中在四个阵营：

| 内核 / 引擎 | 代表客户端 | 协议覆盖 | 规则分流 | 内存与性能 | 真实评价 |
| --- | --- | --- | --- | --- | --- |
| **mihomo（原 Clash.Meta）** | [Clash Verge Rev](/clients/clash-verge/)、CMFA、FlClash | 极全（SS-2022、VMess、VLESS Reality、Trojan、Hy2、TUIC v5、AnyTLS） | 极强，支持策略组、故障转移与 `.mrs` 规则集 | 桌面端中等偏轻；移动端精简规则后可控 | 机场生态适配度最高，直接下发 YAML 即可上手 |
| **Xray-core / V2Ray-core** | [v2rayN](/clients/v2rayn/)、[v2rayNG](/clients/v2rayng/) | 很全，对 VLESS + Vision + Reality 支持最原生 | 够用，以路由列表与 GeoIP/GeoSite 为主 | 轻量省电，老旧安卓机很稳 | 容错率高，单节点分享链与通用 Base64 几乎通吃 |
| **sing-box** | [sing-box](/clients/sing-box/)（SFM/SFA/SFI）、v2rayN | 极全，新协议跟进最快 | 很强，JSON 结构 + `.srs` 二进制规则集 | 内存与并发表现优秀，适合服务器与软路由 | 工程化强，手写 JSON 有门槛，大版本偶有字段变更 |
| **苹果自研引擎** | [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/)、[Quantumult X](/clients/quantumult-x/)、Surge | 主流协议齐全（各家跟进节奏略有先后） | Stash 吃 Clash 语法，QX 强在脚本，小火箭偏简洁 | 深度适配 iOS `Network Extension` 内存限制 | 外区买断省心，但无法直接跨非苹果平台复用 |

看懂这张表就能避开最大历史坑：**彻底淘汰归档停更的老软件**。几年前人手一份的 [Clash for Windows](/clients/clash-for-windows/)、ClashX 和旧版 Clash for Android 早已停更，内置旧内核不认 Reality、Hysteria2 和 TUIC v5。导入新机场订阅后节点全红超时，多半不是机场跑路，而是客户端太老。新装机一律选活跃维护内核，协议细节可延伸看 [主流代理协议全面对比](/protocols/) 与 [Clash Meta（mihomo）内核指南](/clients/clash-meta/)。

## 二、五大平台主力客户端全景对比与真实取舍

不同操作系统的网络栈、权限模型和软件生态差异极大，不存在“一套软件无脑通吃五个平台还不带任何缺点”的神话。下面这张表把五个平台目前最值得装的主力与备选客户端拉出来横向对比，同时把每款软件的短板也摊开说清楚：

| 操作系统 | 首选主力客户端 | 强力备选客户端 | 授权与获取渠道 | 平台专属痛点与真实取舍 |
| --- | --- | --- | --- | --- |
| **[Windows](/clients/windows/)** | [Clash Verge Rev](/clients/clash-verge/) | [v2rayN](/clients/v2rayn/)、[sing-box](/clients/sing-box/) | 免费开源（GitHub Releases） | Clash Verge Rev 界面直观、覆写方便，但基于 Tauri/WebView2，极少数精简版系统会缺 WebView2 运行组件；v2rayN 界面偏传统表格风，但多内核切换极其稳健，救场能力一流 |
| **[macOS](/clients/mac/)** | [Clash Verge Rev](/clients/clash-verge/) | [Stash](/clients/stash/)、Surge、[v2rayN](/clients/v2rayn/) | 开源免费 / 官网或外区买断 | 免费派选 Clash Verge Rev，原生支持 Apple Silicon，只需过一次 Gatekeeper 放行；愿意花钱买精致原生体验和 iCloud 多设备同步的直接上 Stash；Surge 极强但价格面向重度开发与网络调试人群 |
| **[Android](/clients/android/)** | [v2rayNG](/clients/v2rayng/) | Clash Meta for Android、FlClash、[sing-box](/clients/sing-box/) | 免费开源（GitHub / F-Droid / Play） | v2rayNG 省电、稳、上手零门槛，但策略组自动分流不如 Clash 系精细；CMFA 完美承接桌面端 Clash 规则，但在国产定制 ROM 上更需要老老实实做好电池无限制与后台加锁 |
| **[iOS](/clients/ios/)** | [Shadowrocket](/clients/shadowrocket/)（小火箭） | [Stash](/clients/stash/)、[Quantumult X](/clients/quantumult-x/)、[sing-box](/clients/sing-box/) | 外区 App Store 买断（sing-box 免费） | 全都要先过外区 Apple ID 这一关；小火箭性价比最高、几乎所有机场都有一键导入；Stash 适合电脑用 Clash 的人无缝迁移；QX 脚本和去广告生态强，但新手容易把配置改乱导致闪断 |
| **[Linux](/clients/linux/)** | 桌面：[Clash Verge Rev](/clients/clash-verge/)<br>无桌面：[mihomo](/clients/clash-meta/) / [sing-box](/clients/sing-box/) | [v2rayN](/clients/v2rayn/) Linux 版、dae | 免费开源（deb/rpm/AUR/二进制） | 桌面版系统代理只管浏览器，终端/apt/Docker 必须配环境变量或开 TUN；无桌面 SSH 服务器切忌盲目开全局 TUN，防止路由表改动把自己踢出 SSH 连接 |

挑客户端时，有个很实用的“反焦虑原则”：**每个平台只保留 1 款主力 + 最多 1 款备用，不要在一台电脑上装四五个代理软件轮流开**。很多人电脑里同时躺着 Clash Verge、v2rayN、某浏览器免费插件甚至游戏加速器，一旦忘记彻底退出前一个软件，本地端口（7890、7897、10808）和 Windows/macOS 系统代理开关就会互相打架，最后连百度都打不开。

## 三、订阅格式、User-Agent 与“导入就报错”的真相

搞定软件后，90% 的新手卡点出现在“把订阅链接贴进去，结果报错或节点数是 0”。其实背后逻辑非常朴素：**客户端就像播放器，订阅链接就像歌单，格式对不上自然放不出来**。

机场用户面板里通常能看到好几种链接，或者只有一个所谓的“通用订阅链接”。不同格式的对应关系如下：

| 订阅格式 | 典型特征 | 主要适配客户端 | 常见踩坑表现 |
| --- | --- | --- | --- |
| **Clash / Mihomo YAML** | 明文 YAML 文本，包含 `proxies`、`proxy-groups`、`rules` 等字段 | [Clash Verge Rev](/clients/clash-verge/)、Clash Meta for Android、[Stash](/clients/stash/)、FlClash、纯 [mihomo](/clients/clash-meta/) | 贴进 v2rayNG 会提示无法解析；若订阅里含旧版不兼容语法或特殊字符，部分客户端会报 YAML 语法错误 |
| **通用 Base64 节点列表** | 打开后是一大段无规律字母数字，解码后是一行行 `ss://`、`vmess://`、`vless://`、`trojan://`、`hy2://` | [v2rayN](/clients/v2rayn/)、[v2rayNG](/clients/v2rayng/)、[Shadowrocket](/clients/shadowrocket/) | 贴进 Clash Verge Rev 往往只能看到裸节点或直接导入失败，因为缺少策略组和规则结构 |
| **sing-box JSON** | 标准 JSON 结构，含 `inbounds`、`outbounds`、`route`、`dns` | [sing-box](/clients/sing-box/)（全平台）、部分支持 sing-box 模板的图形壳 | 对版本号较敏感，sing-box 1.11/1.12 等版本升级后旧格式字段可能报废弃或启动失败 |
| **Quantumult X 专属节点/配置** | 逗号分隔的 QX 专用语法行（如 `shadowsocks=...`、`trojan=...`） | [Quantumult X](/clients/quantumult-x/) | 只能给 QX 用，拿去给小火箭或 Clash 导入必然识别不了 |

### 为什么“通用订阅链接”有时候灵，有时候不灵？

很多现代机场面板只给你一个订阅 URL，背后靠请求头里的 **User-Agent（UA）** 来识别软件：Clash Verge Rev 带 `clash-verge` 或 `clash.meta` 会拿到 Clash YAML；Shadowrocket 带 `Shadowrocket` 会拿到 Base64 节点列表；如果直接在 Chrome 浏览器里粘贴链接回车，浏览器带的是 `Mozilla/5.0`，机场要么吐出一串 Base64 乱码，要么出于防爬返回 `403`。

所以**不要用浏览器直接打开订阅链接来判断它是不是坏了**。在 Linux 命令行用 `curl` 拉取 Clash 订阅时，也要加上 `-A "clash-verge/v2.0"` 伪装 UA。另外尽量少用野生的第三方免费在线订阅转换——订阅链接本身相当于账号凭证，交给陌生服务器存在流量被盗刷或被夹带恶意规则的风险。具体导入步骤与报错定位可对照 [机场订阅导入教程](/tutorials/subscription-import/) 和 [机场订阅失效排查](/troubleshooting/subscription-failed/)。

## 四、系统代理、TUN、分应用代理与局域网共享怎么选

装好客户端、导入节点之后，界面上通常摆着好几个开关：系统代理（System Proxy）、TUN 模式（虚拟网卡 / 增强模式）、规则 / 全局 / 直连、允许局域网连接（Allow LAN）。很多人把能点的开关全打开，结果电脑变卡、公司内网进不去、手机半天掉一半电。

先把这四种流量接管方式的底层差别摸清楚，你就能按需精确开启：

| 工作方式 | 接管层级 | 实际覆盖范围 | 对系统与续航的影响 | 最适合的场景 |
| --- | --- | --- | --- | --- |
| **系统代理（System Proxy）** | 应用层（HTTP / SOCKS5） | 遵循系统代理设置的浏览器（Chrome、Edge、Safari、Firefox）及部分桌面 App | 极低，几乎不增加额外耗电，不影响局域网和多数公司 VPN | 日常查资料、看 YouTube/Netflix、网页版 AI 工具、轻度办公 |
| **TUN 虚拟网卡（增强模式）** | 网络层（虚拟网卡 + 路由表接管） | 几乎全部 TCP/UDP 进程，包括终端命令行、Git、Docker、UWP、Telegram、Discord 语音、游戏客户端 | 中等，所有流量经过用户态协议栈，笔记本离电时略微增加耗电；可能与企业 VPN 抢路由 | 写代码跑终端、需要 UDP 语音或联机、软件本身不支持配置代理端口 |
| **分应用代理（Per-App Proxy）** | 系统 VPN 框架按包名过滤（Android 强项） | 仅放行或拦截指定 App 的流量，其余 App 完全不进代理隧道 | 最低且最干净，避免国产 App 绕路和银行 App 触发异地风控 | Android 手机日常必开（黑名单绕过国产 App，或白名单仅放行海外 App） |
| **局域网共享（Allow LAN）** | 局域网代理端口监听 | 同一 Wi-Fi 下手动填了代理 IP 与端口的其他设备（PS5、Switch、电视盒、另一台手机） | 仅依赖宿主机在线，无侵入性 | 给无法直接装客户端的主机或临时设备共享网络 |

### 关于“规则模式（Rule）”与 DNS 的两句大实话

日常 99% 的时间请保持 **规则模式（Rule）**，不要长期挂全局（Global），否则国内网站、微信图片和公司 OA 全部绕路海外且狂烧流量。只有在测试冷门海外站是否漏进规则或排障时才临时切全局。

很多“测速有延迟但打不开网页”的根因其实在 **DNS**。开启 TUN 时现代客户端通常配合 **Fake-IP** 工作：先返回 `198.18.x.x` 虚拟内网 IP，连接时再按域名分流，速度极快且防污染。注意终端里 `ping google.com` 看到 `198.18.0.x` 且延迟 `1ms` 只是本机虚拟网卡回包，不是物理延迟；若少数内网认证工具不认 Fake-IP，把域名加进 `fake-ip-filter` 或临时切回系统代理即可。

## 五、按四类真实人群配齐“不折腾”的全平台方案

光看参数表还是容易犯选择困难症。下面直接按日常最常见的四类用户画像，给出一套经过大量实测验证的跨设备组合，你可以直接照抄。

### 组合 1：日常办公、查资料、看流媒体与用 AI 工具

这是人数最多的一类人群：平时上班用 Windows 或 Mac 电脑，通勤和在家刷手机用 iPhone 或 Android，核心诉求就四个字——**稳、省心、别折腾**。

- **Windows / macOS**：统一装 [Clash Verge Rev](/clients/clash-verge/)，平时只开“系统代理 + 规则模式”，开启定时自动更新订阅。
- **iPhone**：装 [Shadowrocket](/clients/shadowrocket/)（性价比高）或 [Stash](/clients/stash/)（界面和 Clash 规则最契合）。
- **Android**：习惯轻量省电装 [v2rayNG](/clients/v2rayng/)，希望策略组自动分流和电脑保持一致就装 Clash Meta for Android，并务必把微信、支付宝、银行 App 加进分应用代理的绕过名单。
- **配置要点**：如果经常用 ChatGPT、Claude 或看 Netflix/Disney+，尽量在策略组里把 AI 和流媒体固定到延迟稳、解锁正常的地区节点（如新加坡、日本、美国等），不要对 AI 组开“每 5 分钟自动测速切换”，否则 IP 频繁跳动很容易触发账号风控。节点挑选细节可参考 [机场节点选择教程](/tutorials/node-selection/)。

### 组合 2：程序员、科研人员与终端重度用户

写代码时最让人抓狂的，往往是浏览器里 GitHub 打开飞快，切到终端跑 `git pull`、`npm install`、`pip install`、`brew upgrade`、`docker pull` 却一个个卡死超时。

- **Windows**：用 [Clash Verge Rev](/clients/clash-verge/) 安装服务模式并按需开启 TUN，或者给 PowerShell 配好临时代理函数；用 WSL2 的直接升级到 Windows 11 的 `mirrored` 镜像网络模式，省去一大堆防火墙和宿主机 IP 折腾。详见 [Windows 机场客户端指南](/clients/windows/)。
- **macOS**：外出用电池时开系统代理，在 `~/.zshrc` 里写好 `proxy_on` / `proxy_off` 两个函数按需给终端挂代理；插电干重活时再开 TUN。详见 [Mac 机场客户端指南](/clients/mac/)。
- **Linux 桌面 / 服务器**：桌面端用 [Clash Verge Rev](/clients/clash-verge/) 或 [v2rayN](/clients/v2rayn/)；无桌面 SSH 开发机、实验室 GPU 机器用 `mihomo` 或 `sing-box` 跑 `systemd` 守护进程，给 `apt`、`dockerd`、Shell 分别配好代理与 `NO_PROXY`，尽量不动默认路由表。详见 [Linux 机场客户端指南](/clients/linux/)。

### 组合 3：老旧轻薄本、低配安卓机与极简省电派

手里是 8GB 内存的老笔记本，或者几年前的安卓备用机，最怕代理软件后台吃掉几百兆内存、疯狂唤醒 CPU 导致机身发烫掉电。

- **Windows 老机**：放弃重型界面，直接装 [v2rayN](/clients/v2rayn/)，关闭不必要的实时监控日志。
- **Android 老机**：装 [v2rayNG](/clients/v2rayng/)，选择白名单模式的分应用代理（只勾 Chrome、YouTube、Telegram 等少数必须出网的 App），国产软件完全不进 VPN 隧道，续航几乎和没开代理一样。
- **Linux 轻量环境**：纯二进制跑 [sing-box](/clients/sing-box/) 或 `mihomo`，内存占用常常能压在几十兆以内，通过 SSH 端口转发临时开 Web 面板切节点，平时零 GUI 开销。

### 组合 4：苹果全家桶与多设备家庭共享

家里同时摆着 MacBook、iPhone、iPad 甚至 Apple TV，最烦的是改一条分流规则要在四台设备上各敲一遍。

- **主力推荐**：[Stash](/clients/stash/)（支持 iOS / iPadOS / macOS / tvOS，原生兼容 Clash 语法且带 iCloud 同步），或者 iPhone/iPad/Apple TV 统一用 [Shadowrocket](/clients/shadowrocket/) 搭配局域网配置共享。
- **客厅与主机**：tvOS 17 及以上可以直接在 Apple TV 上装原生代理软件，不用再折腾旁路由；PS5、Switch 这类游戏主机则可以临时连到 Mac 或 Windows 开启“允许局域网连接”后的本地端口。

### 顺带提醒：客户端选好了，订阅怎么和自身用量匹配？

很多人问“我配好了全平台客户端，到底该买哪家订阅”。客户端本身只负责跑通道，套餐合不合适得看你的月流量消耗、设备数量和付费习惯。如果你还没有选定服务商，建议先浏览本站的 [2026 机场推荐排行榜](/airport-ranking/)，对照当前六家白名单品牌的排名与套餐结构（**光年梯 → 极连云 → 快狸 → 速界 → 边缘节点 → 可信云**）来按需挑档：

- **百元内轻度长待机或备用**：可以先看排名前两位的年付小包方案，比如 [光年梯测评](/reviews/guangnianti/) 中核验到的 89 元/年（每月 50G，另有 18 元/120G 月付基础档），以及 [极连云测评](/reviews/jilianyun/) 中核验到的 96 元/年（每月 60G）和 399 元 600G 不限时流量包。
- **不愿绑年付、偏好按月灵活试错或中档主力**：可以重点对比 [快狸测评](/reviews/kuaili/)（15 元/50G 起步、35 元/250G 灵狸档）、[速界测评](/reviews/sujie/)（15 元/50G 起步、25 元/130G 极速版）以及走单档直给路线的 [边缘节点测评](/reviews/bianyuan-jiedian/)（25 元/100G）。
- **纯月付大流量与多设备消耗**：可以对比 [极连云测评](/reviews/jilianyun/) 的 60 元/500G、122 元/1T 档位，以及 [可信云测评](/reviews/kexinyun/) 从 15 元/60G、25 元/150G 一路给到 200 元/1.2T 的月付梯度。

需要特别说明的是，各家机场在不同时期的底层线路架构、协议清单与客户端专属订阅说明都会随运维动态调整（本站档案中未公开核验的线路与协议字段均严格标注为待核验）。实际购买前建议先从月付小档位实测你所在宽带运营商的晚高峰表现，导入客户端时以机场用户面板当前提供的官方订阅链接与兼容说明为准。关于流量倍率与重置周期的算账技巧，可延伸看 [机场流量和套餐计费解释](/tutorials/traffic-billing/)。

## 六、全平台通用的安全底线与六个高频踩坑点

不管你用哪个系统、装哪款软件，下面这六条都是无数人用重装系统、丢账号、被断网换来的经验，照着避开能省掉九成麻烦：

1. **绝不在搜索引擎广告位或“中文破解站”下安装包**  
   去百度搜“Clash 下载”“v2rayN 官网”“小火箭免费版”，首页飘着的所谓“中文官网”里混着大量二次打包的木马，轻则弹广告、改浏览器主页，重则监控剪贴板窃取虚拟币地址或账号密码。桌面端与 Android 统一认准 GitHub 官方仓库的 Releases，下载完最好顺手核对一下发布页提供的 SHA256 校验值；iOS 统一认准外区官方 App Store 正版开发者。
2. **系统时间不准，TLS 和 VMess 会整片挂掉**  
   如果你是 Windows + Linux 双系统用户，或者电脑主板电池老化导致系统时间差了两三分钟，代理节点的 TLS 证书校验和 VMess 时间戳防重放机制会直接拒绝握手，表现就是“所有节点全红、一个都连不上”。遇到全军覆没时，第一件事就是检查系统时钟是不是自动同步到了标准网络时间。
3. **异常退出导致系统代理残留，直接“全网断连”**  
   桌面端软件如果被任务管理器强杀、或者开着代理直接强制关机，Windows 和 macOS 的系统代理设置可能依然指向 `127.0.0.1:7897`（或 `10808`），但后台监听程序已经不在了，结果重启后浏览器报“无法连接到代理服务器”。遇到这种情况别慌，去系统的网络代理设置里把代理开关手动关掉，网络立刻恢复。
4. **浏览器代理插件抢占控制权**  
   很多老用户以前装过 SwitchyOmega、ZeroOmega，或者装了某些来路不明的“免费 VPN 浏览器扩展”。浏览器扩展的代理优先级通常高于操作系统代理，结果你在桌面客户端里切了半天节点、甚至关了客户端，浏览器依然死死指着旧端口。使用桌面客户端统一接管时，记得把浏览器代理扩展切回“系统代理”或干脆禁用。
5. **同时开着公司 VPN 和个人代理 TUN 模式**  
   企业常用的 Cisco AnyConnect、GlobalProtect、Pulse Secure、EasyConnect 都会重写本机路由表和 DNS。此时再开机场客户端的 TUN 模式，两个虚拟网卡会互相抢默认路由，轻则公司内网掉线，重则内外网全瘫。正确做法是办公期间关掉机场 TUN，只留本地代理端口（如 `127.0.0.1:7897`），在单独的浏览器配置（Profile）里通过代理扩展按需走这个端口，让工作流和个人流量彻底隔离。
6. **移动端狂塞几十万条第三方去广告规则**  
   桌面电脑 16GB/32GB 内存，加载几十万条规则不痛不痒；但 iOS 的 `Network Extension` 内存限制非常死板，Android 后台内存吃紧时也会优先干掉大内存进程。手机端切忌把网上搜来的各种庞大规则集一股脑全叠上去，优先用编译后的二进制规则集（`.mrs` / `.srs`）或机场自带的精简分流规则，稳定不断流比多拦截两条冷门广告重要得多。

## 七、遇到问题别瞎重装：快速排错定位表

客户端出毛病别急着卸载重装——很多时候配置没坏，重装反而丢了订阅和自定义规则。按表顺查五分钟内就能锁定根因：

| 故障现象 | 最常见根因 | 第一步处理动作 | 排查入口 |
| --- | --- | --- | --- |
| 订阅报错 / 节点数为 0 | 格式不匹配、订阅域名被干扰、套餐到期或流量归零 | 核对套餐状态与 Clash/Base64 格式；尝试通过代理更新或换备用订阅域名 | [订阅失效排查](/troubleshooting/subscription-failed/) |
| 测速全 Timeout / -1ms | 系统时间偏差超 90 秒、内核过旧、与其他 VPN 冲突 | 同步系统时间；升级现代内核；关闭其他 VPN/加速器后重试 | [连接失败排查](/troubleshooting/connection-failed/) |
| 测速正常但网页打不开 | 系统代理未开、浏览器扩展抢权、DNS 或 Fake-IP 异常 | 检查系统代理与浏览器扩展；无痕窗口测试；临时切全局或换节点对比 | [连接失败排查](/troubleshooting/connection-failed/) |
| 浏览器正常但终端/游戏语音不行 | 仅开系统代理，终端不认系统代理或缺少 UDP 转发 | 开启 TUN 模式（先装服务模式），或给终端配 `HTTP_PROXY` 环境变量 | 对应平台指南 |
| 国内网站或公司内网变慢/打不开 | 误开全局模式、绕过列表缺内网段、国产 App 绕路 | 切回规则模式；核对 Bypass 内网段；Android 分应用绕过国产 App | [兼容性指南](/tutorials/client-compatibility/) |
| 手机锁屏十分钟断流 | Android 杀后台，或 iOS 规则过大导致 VPN 扩展 OOM | Android 电池无限制 + 加锁；iOS 精简规则并按需开 On Demand | [Android](/clients/android/) ｜ [iOS](/clients/ios/) |

## 八、全平台客户端教程导航

- **按系统进入**：[Windows](/clients/windows/) ｜ [Mac](/clients/mac/) ｜ [Android](/clients/android/) ｜ [iOS](/clients/ios/) ｜ [Linux](/clients/linux/)
- **桌面与跨平台**：[Clash Verge Rev](/clients/clash-verge/) ｜ [v2rayN](/clients/v2rayn/) ｜ [Clash Meta](/clients/clash-meta/) ｜ [sing-box](/clients/sing-box/) ｜ [Clash for Windows 迁移](/clients/clash-for-windows/)
- **移动端教程**：[v2rayNG](/clients/v2rayng/) ｜ [Shadowrocket](/clients/shadowrocket/) ｜ [Stash](/clients/stash/) ｜ [Quantumult X](/clients/quantumult-x/)
- **配套与选型**：[订阅导入教程](/tutorials/subscription-import/) ｜ [兼容性指南](/tutorials/client-compatibility/) ｜ [2026 机场推荐排行榜](/airport-ranking/) ｜ [机场推荐总览](/airport-recommend/)
