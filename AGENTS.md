# 游戏更新入口

用户说“检查游戏更新”或要求检查已配置游戏公告并同步网站时，按 `automation/README.md` 的当前会话流程完整执行。

当前 Codex 自己理解公告；不要求 OPENAI_API_KEY，不要求用户复制公告或截图。先运行 `automation/session.mjs check`，读其 prompt/schema/batch，输出结构化事实，accept → publish → next，处理全部批次及发布重试，报告真实线上结果。使用 Node 24；PATH 没有 Node 时使用本目录 `.local-node`。

只操作采集器及已关联的两个站。保留来源校验、去重、失败重试、独立发布 checkout 和现有冻结字段。不开启定时器，不上传 ChatGPT 登录凭据。详细边界与真实生产入口以 README 为准。

转发频道没有公告不等于官方没有更新。必须看 sourceCoverage；官方源尚未核实时，用已登录浏览器继续核对，否则报告核对未完成，不能报告“没有新官方公告”。


## 排球站托管

排球站迁移使用 Cloudflare Pages 免费静态部署。继续从采集器的独立 clone 发布；以仓库 `hosting.json` 为准，main 触发 Pages 的 `npm run build` → `out`。用正式域名 `/deployment.json` 的提交号及 codes revision、`/api/code-status` 与 `/codes` 实际内容核对后才标记 published。不要再要求 Vercel 状态成功。保留现有 URL、Codes Title/Description/H1、原 localStorage key；不把本机登录凭据或 Cloudflare Token 上传 GitHub。

Cloudflare GitHub App 本次仅获准新增 `jasperchou57/volleyball-legends-wiki`；保持 Only select repositories 与原有其他仓库授权，不扩大到 All repositories。
