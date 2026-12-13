export interface TopicCard {
  slug: string;
  title: string;
  shortTitle: string;
  href: string;
  badge: string;
  summary: string;
  keywords: string[];
}

export const LINE_TOPICS: TopicCard[] = [
  {
    slug: 'transit',
    title: '中转机场与中转线路详解',
    shortTitle: '中转线路',
    href: '/lines/transit/',
    badge: '主流架构',
    summary: '解析国内入口转发至海外落地的传输机制、稳定性优势与适用人群。',
    keywords: ['中转机场', '中转线路', '中转和直连哪个好'],
  },
  {
    slug: 'bgp',
    title: 'BGP机场与多线BGP架构指南',
    shortTitle: 'BGP线路',
    href: '/lines/bgp/',
    badge: '多运营商优化',
    summary: '说明 BGP 边界网关协议如何改善电信、联通、移动三网跨网互联体验。',
    keywords: ['BGP机场', 'BGP线路', 'BGP和普通线路区别'],
  },
  {
    slug: 'direct',
    title: '直连机场与直连线路解析',
    shortTitle: '直连线路',
    href: '/lines/direct/',
    badge: '成本可控',
    summary: '分析公网直连在高峰期拥堵、路由绕行与预算敏感场景下的真实表现。',
    keywords: ['直连机场', '直连线路', '机场线路区别'],
  },
  {
    slug: 'iplc',
    title: 'IPLC专线机场原理解析',
    shortTitle: 'IPLC专线',
    href: '/lines/iplc/',
    badge: '跨境专线',
    summary: '讲解国际私有租用电路点对点传输特性、合规前提与价格构成。',
    keywords: ['IPLC机场', '专线机场', 'IPLC和IEPL线路区别'],
  },
  {
    slug: 'iepl',
    title: 'IEPL以太网专线指南',
    shortTitle: 'IEPL专线',
    href: '/lines/iepl/',
    badge: '低延迟专线',
    summary: '对比 IEPL 与 IPLC 在封装效率、弹性带宽和晚高峰稳定性上的差异。',
    keywords: ['IEPL机场', '专线机场', 'IPLC和IEPL线路区别'],
  },
];

export const IP_TOPICS: TopicCard[] = [
  {
    slug: 'native',
    title: '原生IP机场指南',
    shortTitle: '原生IP',
    href: '/ip-types/native/',
    badge: '归属地一致',
    summary: '厘清广播 IP 与原生 IP 的注册归属差异，避免被营销概念误导。',
    keywords: ['原生IP机场', '原生IP', '原生IP和住宅IP区别'],
  },
  {
    slug: 'residential',
    title: '住宅IP机场指南',
    shortTitle: '住宅IP',
    href: '/ip-types/residential/',
    badge: 'ISP属性',
    summary: '解释 ASN 类型为 ISP/民用宽带的住宅 IP 特点、成本与风控边界。',
    keywords: ['住宅IP机场', '住宅IP', '机场IP类型怎么选择'],
  },
  {
    slug: 'home-broadband',
    title: '家宽IP机场指南',
    shortTitle: '家宽IP',
    href: '/ip-types/home-broadband/',
    badge: '民用接入',
    summary: '分析家庭宽带出口的带宽上限、动态变化特性以及常见宣传误区。',
    keywords: ['家宽IP机场', '家庭宽带IP'],
  },
  {
    slug: 'datacenter',
    title: '机房IP与数据中心IP解析',
    shortTitle: '机房IP',
    href: '/ip-types/datacenter/',
    badge: '高带宽主流',
    summary: '介绍大多数机场节点使用的托管数据中心 IP 优势与网站风控特点。',
    keywords: ['机房IP', '数据中心IP'],
  },
];

export const PROTOCOL_TOPICS: TopicCard[] = [
  {
    slug: 'ss',
    title: 'Shadowsocks (SS) 机场指南',
    shortTitle: 'SS 协议',
    href: '/protocols/ss/',
    badge: '轻量经典',
    summary: '解析 AEAD 与 SS-2022 加密演进、低资源占用优势及客户端支持现状。',
    keywords: ['SS机场', 'Shadowsocks', 'SS和V2Ray哪个好'],
  },
  {
    slug: 'ssr',
    title: 'ShadowsocksR (SSR) 协议现状与迁移指南',
    shortTitle: 'SSR 协议',
    href: '/protocols/ssr/',
    badge: '历史协议',
    summary: '客观说明 SSR 停止上游维护后的兼容性限制及向现代协议迁移的建议。',
    keywords: ['SSR机场', 'ShadowsocksR'],
  },
  {
    slug: 'v2ray',
    title: 'V2Ray (VMess) 机场指南',
    shortTitle: 'V2Ray / VMess',
    href: '/protocols/v2ray/',
    badge: '生态丰富',
    summary: '讲解 V2Ray 核心与 VMess 传输层组合、时间同步要求及多平台适配。',
    keywords: ['V2Ray机场', 'V2Ray', 'VMess'],
  },
  {
    slug: 'trojan',
    title: 'Trojan 机场指南',
    shortTitle: 'Trojan 协议',
    href: '/protocols/trojan/',
    badge: 'TLS伪装',
    summary: '说明 Trojan 依托标准 TLS 握手的传输原理、性能特点及与 V2Ray 差异。',
    keywords: ['Trojan机场', 'Trojan', 'Trojan和V2Ray区别'],
  },
  {
    slug: 'vless',
    title: 'VLESS 与 REALITY 协议解析',
    shortTitle: 'VLESS 协议',
    href: '/protocols/vless/',
    badge: '新一代轻量',
    summary: '介绍 VLESS 去冗余加密设计与 XTLS/REALITY 在现代客户端中的配置要点。',
    keywords: ['VLESS', '代理协议区别'],
  },
  {
    slug: 'sing-box',
    title: 'sing-box 通用代理内核与协议支持指南',
    shortTitle: 'sing-box',
    href: '/protocols/sing-box/',
    badge: '统一内核',
    summary: '梳理 sing-box 对多协议、规则集与跨平台部署的统一架构价值。',
    keywords: ['sing-box', 'sing-box机场'],
  },
];

export const CLIENT_PLATFORM_TOPICS: TopicCard[] = [
  {
    slug: 'windows',
    title: 'Windows 机场客户端指南',
    shortTitle: 'Windows',
    href: '/clients/windows/',
    badge: '桌面主力',
    summary: '覆盖 Clash Verge、Clash Meta、V2RayN 及 Clash for Windows 历史版本说明。',
    keywords: ['Windows机场', '机场Windows客户端', 'Windows代理客户端'],
  },
  {
    slug: 'mac',
    title: 'macOS / Mac 机场客户端指南',
    shortTitle: 'macOS',
    href: '/clients/mac/',
    badge: 'Apple Silicon / Intel',
    summary: '梳理 Mac 平台 Clash 与 V2Ray 客户端选型、TUN 模式权限及订阅配置。',
    keywords: ['Mac机场', 'macOS机场', 'Mac代理客户端'],
  },
  {
    slug: 'android',
    title: 'Android / 安卓机场客户端指南',
    shortTitle: 'Android',
    href: '/clients/android/',
    badge: '移动主力',
    summary: '详解 v2rayNG 与安卓 Clash 系客户端的分应用代理、耗电优化与订阅导入。',
    keywords: ['Android机场', '安卓机场', '安卓梯子推荐'],
  },
  {
    slug: 'ios',
    title: 'iOS / iPhone 机场客户端指南',
    shortTitle: 'iOS',
    href: '/clients/ios/',
    badge: 'App Store',
    summary: '对比 Shadowrocket、Quantumult X 与 Stash 的订阅格式、规则与使用场景。',
    keywords: ['iOS机场', 'iPhone机场', '小火箭机场'],
  },
  {
    slug: 'linux',
    title: 'Linux 机场客户端指南',
    shortTitle: 'Linux',
    href: '/clients/linux/',
    badge: '开发与服务器',
    summary: '介绍 Linux 桌面与命令行环境下的 sing-box、mihomo 与系统代理配置方法。',
    keywords: ['Linux机场', 'Linux代理客户端', 'Linux客户端教程'],
  },
];
