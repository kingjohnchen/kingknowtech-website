# 锦囊信息官网（Kingknow Website）

锦囊信息官网是一个前后端分离的全栈项目，包含：

- **前台网站**：公司首页、服务/产品、新闻、案例、网点、招聘、合作申请等
- **管理后台**：内容管理、用户/角色/权限、网点、合作、招聘、操作日志等
- **后端 API**：统一提供数据读写、认证鉴权、文件上传等接口

仓库地址：`https://github.com/kingjohnchen/kingknow-website.git`

---

## 技术栈

| 层 | 技术 |
| --- | --- |
| 前台 | React 18、Vite 5、TypeScript、react-router-dom、react-i18next、Zustand |
| 后台 | React 18、Vite 5、TypeScript、Ant Design、Zustand |
| 后端 | FastAPI、SQLAlchemy async、asyncpg、Pydantic、Alembic、Redis |
| 数据库 | PostgreSQL 16 |
| 缓存 | Redis 7 |
| 反向代理 | Nginx 1.27 |
| 编排 | Docker Compose |

---

## 目录结构

```text
.
├── frontend/                  # 前台网站
│   ├── dist/                  # 生产构建产物（构建后生成）
│   └── vite.config.ts
├── admin/                     # 管理后台
│   ├── dist/                  # 生产构建产物（构建后生成）
│   └── vite.config.ts         # base: /admin/
├── backend/                   # FastAPI 后端
│   ├── app/                   # 应用代码
│   ├── database/
│   │   ├── schema.sql         # 数据库结构初始化
│   │   └── init-data.sql      # 初始数据
│   ├── scripts/init_db.py     # 幂等初始化/检查脚本
│   └── .env.example
├── nginx/
│   ├── nginx.conf             # 开发模式反代（Vite dev server）
│   ├── nginx-prod.conf        # 生产 HTTP 反代（静态 dist）
│   └── nginx-prod-https.conf  # 生产 HTTPS 反代
├── docker-compose.yml         # 开发编排
├── docker-compose.prod.yml    # 生产 HTTP 编排
└── docker-compose.prod.https.yml # 生产 HTTPS override
```

---

## 架构说明

```text
浏览器
  ├── /                -> frontend 前台
  ├── /admin/          -> admin 后台
  └── /api/v1/*        -> backend API
                            │
                            ├── PostgreSQL（所有业务数据）
                            └── Redis（缓存/会话等基础设施）

frontend 和 admin 不直接连接数据库；
所有数据都通过 backend 的 /api/v1 接口读写同一个 PostgreSQL。
```

当前架构是**同步直读**：后台提交数据后由 backend 写入 PostgreSQL 并 commit；前台需要刷新页面或发起新的 API 请求才能看到最新数据。项目没有 WebSocket、SSE 或消息队列推送机制。

---

## 本地开发（不使用 Docker）

### 前置条件

- Node.js 20+
- Python 3.12+
- PostgreSQL 16
- Redis 7

### 1. 准备环境变量

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
cp admin/.env.example admin/.env
```

按需修改 `backend/.env`，确保 `DATABASE_URL` 和 `REDIS_URL` 指向你本机的 PostgreSQL/Redis。

### 2. 初始化数据库

在空数据库中执行（任选一种）：

```bash
# 方式一：使用 psql
psql -U postgres -d kingknow_tech -f backend/database/schema.sql
psql -U postgres -d kingknow_tech -f backend/database/init-data.sql

# 方式二：使用项目脚本（已初始化数据库会跳过重复建表和重复插入）
cd backend
python -m scripts.init_db
```

初始化脚本会创建默认管理员：

```text
用户名：admin
密码：Admin123456
```

首次登录后请立即修改密码，尤其是在任何非本机环境中。

### 3. 启动后端

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 4. 启动前台和后台

在仓库根目录执行：

```bash
npm install --prefix frontend
npm run dev --prefix frontend

npm install --prefix admin
npm run dev --prefix admin
```

访问地址：

| 入口 | 地址 |
| --- | --- |
| 前台 | http://localhost:3000/ |
| 后台 | http://localhost:3001/admin/ |
| API 文档 | http://localhost:8000/docs |
| 健康检查 | http://localhost:8000/health |

---

## Docker 开发模式

开发编排使用 Vite dev server + Nginx 反代，适合调试热更新。

### 1. 准备环境变量

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
cp admin/.env.example admin/.env
```

`docker-compose.yml` 会自动把 backend 的 `DATABASE_URL` 和 `REDIS_URL` 覆盖为 compose 服务名：

```text
postgres:5432
redis:6379
```

因此容器内不要使用 `localhost` 连接数据库或 Redis。

### 2. 启动

```bash
docker compose up -d --build
```

访问地址：

| 入口 | 地址 |
| --- | --- |
| 前台 | http://localhost/ |
| 后台 | http://localhost/admin/ |
| API | http://localhost/api/v1 |
| API 文档 | http://localhost/docs |

如果宿主机 80 端口被占用，可修改 `docker-compose.yml` 中 nginx 的端口映射。

### 3. 常用操作

```bash
docker compose ps
docker compose logs -f backend
docker compose logs -f nginx
docker compose down
```

---

## 生产构建与部署

生产模式使用 Vite 构建后的静态文件，由 Nginx 直接提供，不再通过 Vite dev server。

### 1. 构建前后台

在仓库根目录执行：

```bash
npm ci --prefix frontend
npm run build --prefix frontend

npm ci --prefix admin
npm run build --prefix admin
```

构建产物：

```text
frontend/dist/
admin/dist/
```

`admin/dist/index.html` 中的资源路径应为 `/admin/assets/...`，不是 `/assets/...`。

生产构建时 `frontend/.env` 中的 `VITE_API_BASE_URL` 应保持为 `/api/v1`，不要设置为 `http://localhost:8000/api/v1`；同源部署由 nginx 反代 API。

### 2. 准备生产环境变量

创建 `backend/.env.prod`，不要提交到 Git。至少应配置：

```dotenv
ENVIRONMENT=production
DATABASE_URL=postgresql+asyncpg://<user>:<password>@<host>:<port>/<database>
REDIS_URL=redis://<host>:<port>/0
JWT_SECRET_KEY=<replace-with-a-long-random-secret>
CORS_ORIGINS=["https://your-domain.com"]
```

如果使用对象存储，还需配置 `OSS_ENDPOINT`、`OSS_ACCESS_KEY`、`OSS_SECRET_KEY`、`OSS_BUCKET`、`OSS_BASE_URL`。

### 3. 启动生产服务

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

当前生产 Nginx 只监听 **80 端口**，配置位于 `nginx/nginx-prod.conf`：

| 路径 | 说明 |
| --- | --- |
| `/` | 前台静态站点 |
| `/admin/` | 后台静态站点 |
| `/api/v1/` | 后端 API |
| `/docs`、`/redoc`、`/openapi.json` | API 文档 |
| `/uploads/` | 后台上传的图片与文件 |

`/admin` 会 301 跳转到 `/admin/`。后台客户端路由位于 `/admin/...` 下，刷新子页面也能正常回退到 `admin/index.html`。

若需要 HTTPS，将证书放到 `nginx/ssl/`：

```text
nginx/ssl/fullchain.pem
nginx/ssl/privkey.pem
```

然后使用 HTTPS override 启动：

```bash
docker compose -f docker-compose.prod.yml -f docker-compose.prod.https.yml up -d
```

该配置会监听 443、启用 TLS 1.2/1.3，并把 HTTP 请求 301 跳转到 HTTPS。`nginx/ssl/` 已被 Git 忽略，不要提交私钥。

### 4. 数据库初始化

三种方式：

```bash
# 1. PostgreSQL 空数据卷首次启动时，compose 自动执行 schema.sql 与 init-data.sql

# 2. 对已有数据库执行幂等检查与初始化
cd backend
DATABASE_URL='postgresql+asyncpg://<user>:<password>@<host>:<port>/<database>' python -m scripts.init_db

# 3. 手动用 psql 执行 SQL 文件
```

脚本会检查 `admin_users` 表和管理员账号，已存在时跳过，避免重复插入。结构变更仍建议后续通过 Alembic 迁移管理。

### 5. 数据库备份

```bash
cd backend
DATABASE_URL='postgresql+asyncpg://<user>:<password>@<host>:<port>/<database>' \
  bash scripts/backup_db.sh
```

备份默认写入 `backups/`，该目录已被 Git 忽略。生产环境应把备份定时同步到独立存储，而不是只留在应用服务器上。

---

## API 说明

- API 前缀：`/api/v1`
- 登录接口：`POST /api/v1/auth/login`
- 刷新 Token：`POST /api/v1/auth/refresh`
- 登出：`POST /api/v1/auth/logout`
- Swagger：`/docs`
- ReDoc：`/redoc`
- OpenAPI：`/openapi.json`

主要模块：

```text
/auth                 认证
/users                用户管理
/roles                角色管理
/permissions          权限管理
/products             产品/服务
/product-categories   服务分类
/news                 新闻
/news-categories      新闻分类
/banners              轮播图
/stores               网点
/franchise-applications 合作申请
/recruitments         招聘
/cases                案例
/milestones           发展历程
/campus-timeline      校招时间线
/campus-projects      校招项目
/site-configs         站点配置
/operation-logs       操作日志
/page-views           页面访问
/upload               文件上传
```

---

## CI

`.github/workflows/ci.yml` 会在 push 到 `main`/`develop` 或向 `main` 提 PR 时运行：

- backend：ruff 检查 + `unittest` 冒烟测试
- frontend/admin：`npm ci && npm run build`

后端 ruff 规则在 `backend/ruff.toml`，当前只启用致命语法/名称错误，避免既有代码风格差异阻塞 CI。

## 提交前检查

```bash
git status --short
git diff --check
npm run build --prefix admin
npm run build --prefix frontend
backend/.venv/Scripts/python.exe -m compileall -q backend/app
```

提交时不要使用 `git add -f` 强行添加被忽略的文件。

生产环境不要提交以下内容：

- `.env`
- `.env.prod`
- 真实数据库密码
- 真实 JWT 密钥
- 对象存储密钥
- 本地 QA 数据库和脚本
- `node_modules/`、`dist/`、`.venv/`

---

## 部署安全清单

1. 修改默认管理员密码 `Admin123456`
2. 在 `backend/.env.prod` 中设置 `ENVIRONMENT=production` 和足够长的随机 `JWT_SECRET_KEY`
3. 修改 PostgreSQL 默认密码
4. 确认 `.env`、`backend/.env.prod`、`nginx/ssl/` 未被提交
5. 生产构建会自动隐藏后台演示模式与默认账号提示
6. 如需公网访问，在云服务器安全组放行相应端口
7. 公网生产环境建议使用 HTTPS override 并配置真实证书
8. Nginx 已加入安全响应头和登录接口限流；密钥与证书仍需定期轮换
9. 提醒用户：后台改数据后，前台需要刷新或重新请求 API 才能看到更新
