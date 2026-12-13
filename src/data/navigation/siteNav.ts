export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: { label: string; href: string; description?: string }[];
}

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/airport-recommend/',
    children: [
      { label: '2026机场推荐完整指南', href: '/airport-recommend/', description: '核心选购标准与避坑框架' },
      { label: '2026梯子推荐完整指南', href: '/ladder-recommend/', description: '不同网络场景的梯子选型' },
      { label: '机场购买与选择指南', href: '/airport-guide/', description: '从零挑选稳定高性价比机场' },
      { label: '机场品牌对比指南', href: '/brands/compare/', description: '同源数据横向对比工具' },
    ],
  },
  {
    label: '机场排行榜',
    href: '/airport-ranking/',
    children: [
      { label: '2026机场排行榜与评估体系', href: '/airport-ranking/', description: '透明化多维评估而非虚构跑分' },
      { label: '机场品牌大全', href: '/brands/', description: '动态品牌数据库与多维筛选' },
    ],
  },
  { label: '机场品牌库', href: '/brands/' },
  {
    label: '客户端中心',
    href: '/clients/',
    children: [
      { label: 'Windows 客户端专区', href: '/clients/windows/', description: 'Clash Verge、Clash Meta、V2RayN' },
      { label: 'macOS 客户端专区', href: '/clients/mac/', description: 'Mac 代理配置与订阅管理' },
      { label: 'Android 客户端专区', href: '/clients/android/', description: 'v2rayNG 与安卓 Clash 客户端' },
      { label: 'iOS 客户端专区', href: '/clients/ios/', description: 'Shadowrocket、Quantumult X、Stash' },
      { label: 'Linux 客户端专区', href: '/clients/linux/', description: 'sing-box、桌面与终端代理' },
    ],
  },
  {
    label: '线路与协议',
    href: '/lines/',
    children: [
      { label: '机场线路类型详解', href: '/lines/', description: '中转、BGP、直连、IPLC、IEPL' },
      { label: 'IP 类型专题', href: '/ip-types/', description: '原生 IP、住宅 IP、家宽 IP 与机房 IP' },
      { label: '代理协议知识库', href: '/protocols/', description: 'SS、SSR、V2Ray、Trojan、VLESS、sing-box' },
    ],
  },
  {
    label: '使用教程',
    href: '/tutorials/',
    children: [
      { label: '机场订阅导入教程', href: '/tutorials/subscription-import/', description: '通用订阅链接导入与更新' },
      { label: '机场节点选择教程', href: '/tutorials/node-selection/', description: '地区、倍率与低延迟选型' },
      { label: '流量与套餐计费解释', href: '/tutorials/traffic-billing/', description: '月付、季付、按量与倍率机制' },
      { label: '机场客户端兼容性指南', href: '/tutorials/client-compatibility/', description: '订阅格式与协议匹配表' },
    ],
  },
  {
    label: '故障排查',
    href: '/troubleshooting/',
    children: [
      { label: '机场连接失败排查', href: '/troubleshooting/connection-failed/', description: '分步定位无法联网与超时' },
      { label: '机场订阅失效排查', href: '/troubleshooting/subscription-failed/', description: '更新报错、解析失败与恢复' },
      { label: '机场常见问题大全', href: '/faq/', description: '高频问题与实操解答' },
    ],
  },
];

export const FOOTER_COLUMNS = {
  brand: {
    title: '机场地图',
    subtitle: 'airportmap.blog',
    description:
      '专注中文机场推荐、2026梯子推荐、机场线路技术解析、代理协议科普与全平台客户端教程的知识型独立博客。坚持真实资料优先，未核实信息明确标注待核验。',
  },
  coreNav: [
    { label: '2026机场推荐', href: '/airport-recommend/' },
    { label: '2026梯子推荐', href: '/ladder-recommend/' },
    { label: '机场排行榜', href: '/airport-ranking/' },
    { label: '机场品牌库', href: '/brands/' },
    { label: '机场品牌对比', href: '/brands/compare/' },
    { label: '机场选择指南', href: '/airport-guide/' },
    { label: '全站搜索', href: '/search/' },
  ],
  knowledgeNav: [
    { label: '机场线路类型详解', href: '/lines/' },
    { label: 'IP 类型专题（原生/住宅/家宽）', href: '/ip-types/' },
    { label: '代理协议知识库', href: '/protocols/' },
    { label: '全平台客户端中心', href: '/clients/' },
    { label: '新手使用教程', href: '/tutorials/' },
    { label: '连接与订阅故障排查', href: '/troubleshooting/' },
    { label: '机场常见问题大全', href: '/faq/' },
  ],
};

export const FOOTER_BOTTOM_LINKS = [
  { label: '关于我们', href: '/about/' },
  { label: '隐私政策', href: '/privacy/' },
  { label: '服务条款', href: '/terms/' },
  { label: '免责声明', href: '/disclaimer/' },
  { label: '内容纠错', href: '/corrections/' },
  { label: '更新记录', href: '/changelog/' },
  { label: 'Sitemap', href: '/sitemap-index.xml' },
];
