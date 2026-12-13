# 机场品牌数据库维护指南

本目录 (`src/data/airports/`) 是 `airportmap.blog` 全站唯一的机场品牌数据源。

## 动态扩展规则
- 每个品牌对应一个 `.json` 文件（文件名建议与 `slug` 一致）。
- 新增品牌时，只需在此目录放入一个新的 `.json` 文件，重新运行 `npm run build` 后，以下位置会自动生效：
  1. 独立品牌详情页 `/brands/<slug>/`
  2. 品牌数据库列表 `/brands/` 与筛选器
  3. 首页动态品牌展示区与右侧栏
  4. `/airport-recommend/`、`/airport-ranking/` 及 `/brands/compare/` 对比表
- 严禁添加已排除品牌：`Quanta Net`、`PeakRoute`、`Orbit Link`、`Lumen Cloud`（代码层亦内置过滤保护）。
- 未核实的字段必须填 `"待核验"`，且未提供授权注册链接前 `allowPurchaseCta` 必须保持 `false`。
