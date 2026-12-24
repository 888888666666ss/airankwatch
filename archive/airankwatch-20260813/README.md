# AirRankWatch

AI 驱动的排名监控平台

## 技术栈

- **框架**: Next.js + Vinext (React Server Components)
- **部署**: Cloudflare Workers
- **构建工具**: Vite
- **样式**: Tailwind CSS

## 项目结构

```
airankwatch/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   └── hello/         # 示例 API
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页
├── .gitignore
├── next.config.ts         # Next.js 配置
├── package.json           # 依赖管理
├── postcss.config.mjs     # PostCSS 配置
├── tsconfig.json          # TypeScript 配置
├── vite.config.ts         # Vite 配置
└── wrangler.jsonc         # Cloudflare Workers 配置
```

## 开发命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 本地预览
npm run start

# 部署到 Cloudflare
npm run deploy
```

## 部署状态

- [ ] GitHub 仓库推送（网络问题待解决）
- [ ] Wrangler 登录配置
- [ ] Cloudflare 部署

## 环境要求

- Node.js 18+
- npm

---

*创建于 2026-08-13*
