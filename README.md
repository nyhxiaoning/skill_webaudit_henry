# Website Audit Skill

基于 Lighthouse CLI 的网站性能审计技能，输出为结构化 JSON，便于在代理/自动化流程中消费。

## 功能
- 调用 `lighthouse` 对指定 URL 执行审计
- 返回 `performance` 评分与完整原始报告 JSON
- 提供可执行 CLI 便于本地自测

## 快速开始（本地自测）
1. 安装依赖并构建
   ```bash
   npm install
   npm run build
   ```
2. 运行 CLI 进行审计（需要本机已安装 Chrome 或使用 Lighthouse 内置下载）
   ```bash
   node dist/cli.js --url https://example.com
   # 或安装到全局后使用：
   # npm link && website-audit --url https://example.com
   ```
3. 输出示例
   ```json
   {
     "score": 0.92,
     "raw": { "...": "完整的 Lighthouse JSON" }
   }
   ```

> 提示：若在 CI/无头环境执行，可在 `websiteAuditSkill` 中为 lighthouse 追加 `--chrome-flags=\"--headless=new\"` 等参数。

## 作为包使用
构建完成后：
```ts
import { websiteAuditSkill } from 'websiteauditskill_henry';

const res = await websiteAuditSkill({ url: 'https://example.com' });
console.log(res.score);
```

## 技能元数据（App Store 友好）
仓库根目录包含 `skill.json`：
- `name`: 技能标识（`website_audit`）
- `entry`: 打包入口（`./dist/index.js`）
- `schema`: 入参/必填项定义

## 发布到技能商店/生态
1. 确保仓库公开并包含以下内容：
   - `package.json`（`type: module`、`main: dist/index.js`、`bin` 已配置）
   - `dist` 构建产物、`skill.json`、`README.md`
   - 语义化版本（更新改动时 bump 版本）
2. 打包与发布到 npm（可选）：
   ```bash
   npm run build
   npm publish --access public
   ```
3. 将仓库推送到 GitHub 并打 tag：
   ```bash
   git tag v1.0.0
   git push --tags
   ```
4. 提交至技能目录/应用商店收录（若平台需要），提供：
   - 仓库地址、安装说明、技能简介/截图
   - 技能标识与示例调用
5. 用户安装/使用（以 Skills CLI 为例）：
   ```bash
   npx skills add <owner/repo@website-audit> -g
   # 或直接作为 npm 包安装后在代理中 import 使用
   ```

## 输出结构
```ts
interface WebsiteAuditOutput {
  score: number; // performance 0~1
  raw: any;      // 完整 Lighthouse JSON 输出
}
```

## 运行要求
- Node.js >= 18.17
- 网络可访问目标 URL
- 本机可运行 Lighthouse（通常需要 Chrome/Chromium）

## License
ISC
