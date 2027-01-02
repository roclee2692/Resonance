# 共振 · Resonance

[简体中文](README.md) · [English](README.en.md) · [Deutsch](README.de.md)

面向情侣及已婚／同居伴侣的结构化对话工具。两人依次独立完成场景题，获得维度雷达图、分歧摘要和对话引导。它不预测关系未来，也不是心理诊断、临床测验或适配度裁决。

> 没有标准答案；重要的是了解彼此如何思考。

## 功能与使用

- 情侣版侧重倾向和期待；已婚／同居版侧重自述的现实相处模式。
- 两人共同使用同一浏览器、同一标签页，A 作答后交给 B。两人使用同一会话种子与题目配置；不需要账户。
- 中文/英文界面切换（本 README 提供德文文档，不代表应用支持德文）。
- 双人雷达图、维度摘要、每维度对话提示及 PNG 结果导出。

下表为**每人实际题量**；两人各做一遍。以作答页面计数为准，当前首页英文有将题量称为维度、Full 选择器固定显示 110 的文案偏差。

| 版本 | Quick | Standard | Full |
| --- | ---: | ---: | ---: |
| 情侣 | 21（7 维） | 49（7 维） | 110（10 维） |
| 已婚／同居 | 21（7 维） | 49（7 维） | 63（7 维） |

Quick/Standard 在各维度按照同一会话种子抽题；选择器优先包含 weight ≥ 2 的题。Full 每维最多 11 道，以当前题库顺序选取。

## 测评维度

| 情侣版核心 7 维 | 已婚／同居版 7 维 |
| --- | --- |
| 人生观 | 人生方向 |
| 价值观 | 价值观 |
| 金钱观 | 金钱管理 |
| 冲突处理 | 冲突模式 |
| 情绪成熟度 | 情感连接 |
| 养育观 | 育儿协作 |
| 成长兼容性 | 共同成长 |

情侣 Full 额外包含生活合作、亲密与边界、社交节奏。详见 [维度配置](src/data/dimensions.ts) 和 [题库](src/data/questions/)。

## 技术栈

React 18、TypeScript、Vite、Tailwind CSS、Recharts、react-i18next；Mulberry32 与 Fisher-Yates 实现基于种子的抽题；html2canvas 生成 PNG。localStorage 保存会话；Express 提供构建后的静态页面及 SPA 路由，没有答题提交 API 或账户系统。

## 本地运行

原项目要求 Node.js 18+；建议使用受支持、与锁定依赖兼容的 Node.js LTS 版本和 npm。

```bash
git clone https://github.com/roclee2692/Resonance.git
cd Resonance
npm ci
npm run dev

# Production
npm run build
npm start
```

开发地址以 Vite 终端输出为准；`npm run build` 先执行 TypeScript 检查再生成 `dist/`；`npm start` 通过 Express 提供页面，默认端口 5173，可用 PORT 修改。[Render 配置](render.yaml) 提供部署模板，不代表当前在线实例或自动部署状态已经验证。

## 隐私与会话

两人的回答、分数、历史和随机种子保存于同一站点的浏览器 localStorage。正常情况下重新打开同一浏览器、同一站点会自动进入已保存的阶段；没有跨设备同步、独立恢复链接或账户恢复。禁用存储、清除站点数据、浏览器模式或题库版本变更均可能影响恢复。

- 一次仅使用一个标签页；其他已打开的旧标签页可能以旧状态覆盖新会话，重测前关闭重复标签页。
- 页面可能加载外部 Google Fonts；浏览器本地答题数据不等同于完全离线或无网络请求，也不是加密保护。
- 结果 PNG 含两条雷达轨迹、结果摘要等，不含逐题回答，但仍可能暴露敏感信息。支持时尝试系统分享；否则触发 PNG 下载，取消分享也可能触发下载。分享/下载的副本不会由 Retake 删除。

## 项目结构

- [src/components/](src/components/)：题卡、雷达、维度细节、导出与中英切换
- [src/data/](src/data/)：维度、题库、对话引导及类型
- [src/hooks/useAssessment.ts](src/hooks/useAssessment.ts)：答题状态及浏览器持久化
- [src/pages/](src/pages/)：首页、答题、结果
- [src/utils/](src/utils/)：评分、抽题、存储、图片导出
- [src/i18n/](src/i18n/)：中文和英文文案

## 评分逻辑与局限

实现先分别计算 A/B 每个维度内的题目加权平均（四舍五入到一位小数），再计算维度绝对差及维度加权平均 D，而非逐题绝对差加权。

```text
avg(A,d) = round_1(Σ(questionWeight × scoreA) / Σ(questionWeight))
gap(d)   = |avg(A,d) - avg(B,d)|
D        = Σ(dimensionWeight × gap(d)) / Σ(dimensionWeight)
```

B 同理。总体标签的边界为 ≤1.2、≤2.2、≤3.2、>3.2；维度摘要按 ≤1.5、(1.5, 3]、>3 分组。由于先平均，题目层面的相反分歧可能抵消；题目权重 2 也不等于独立的否决机制。阈值与权重属于设计启发式，不是经验证的临床判定或预测准确率。回答受情境、自我报告和时间影响；同分不保证逐题一致。

实现见 [scoring.ts](src/utils/scoring.ts)，设计动机与参考文献见 [方法论](docs/METHODOLOGY.md)；后者为背景设计，不代表量表经过心理测量验证。

## 贡献

欢迎补充场景题及改进措辞、可访问性和翻译。见 [贡献指南](docs/CONTRIBUTING.md)、[题目设计](docs/QUESTION_DESIGN.md)，使用 [新增题目](.github/ISSUE_TEMPLATE/new-question.md) 或 [问题报告](.github/ISSUE_TEMPLATE/bug-report.md) 模板。

## 许可

仓库 [LICENSE](LICENSE) 为 MIT © 2025 contributor；目前应用页脚另写“仅非商业使用”。两处表述不一致，本文不改变许可证或代替维护者解释授权范围。
