# layho-blog 部署指南

## 推荐方案：Docker + VPS（最简单稳定）

### 为什么不用 Vercel？
Vercel 是无服务器架构，不支持 SQLite 文件持久化。这个项目用 SQLite 作为数据库，需要持久磁盘。

### 推荐平台
| 平台 | 价格 | 特点 |
|------|------|------|
| Railway | $5/月起 | 一键部署，支持持久卷 |
| Fly.io | 免费额度 | 全球边缘节点 |
| 阿里云/VPS | ¥30-50/月 | 国内访问快 |
| DigitalOcean | $4/月 | 稳定，教程多 |

---

## 方案一：Docker 部署（推荐，一次构建到处运行）

项目里已包含 `Dockerfile`，三步上线：

### 1. 在 VPS 上安装 Docker
```bash
curl -fsSL https://get.docker.com | bash
```

### 2. 拉取代码并构建
```bash
git clone git@github.com:layho/layho-blog.git
cd layho-blog
docker build -t layho-blog .
```

### 3. 运行
```bash
docker run -d \
  --name layho-blog \
  --restart always \
  -p 3000:3000 \
  -v $(pwd)/data:/app/prisma \
  -e JWT_SECRET=your-random-secret-string \
  layho-blog
```

访问 `http://你的服务器IP:3000` 即可。

---

## 方案二：Railway 部署（最简单，鼠标点点）

1. 注册 [railway.app](https://railway.app)
2. 授权 GitHub，选择 `layho/layho-blog` 仓库
3. Railway 自动检测 Dockerfile 并部署
4. 添加持久卷：Setting → Volumes → 添加 `/app/prisma`
5. 添加环境变量：`JWT_SECRET=你的随机密钥`
6. 绑定自定义域名

---

## 方案三：直接运行（VPS 上）

```bash
# 安装 Node.js 20+
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# 安装 SQLite 编译依赖
apt install -y python3 make g++

# 克隆项目
git clone git@github.com:layho/layho-blog.git
cd layho-blog

# 安装依赖并构建
npm install
npm run build

# 用 PM2 守护进程
npm install -g pm2
pm2 start npm --name layho-blog -- start
pm2 save
pm2 startup
```

---

## 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `JWT_SECRET` | JWT 签名密钥 | `blog-secret-change-me-in-production` |

**生产环境必须改！** 生成随机密钥：
```bash
openssl rand -hex 32
```

---

## 首次登录

默认管理员账号：`admin` / `admin123`

**上线后第一时间改密码！** 目前密码是明文存储的（demo 项目），生产环境建议加 bcrypt hash。

---

## 数据库备份

SQLite 是单文件数据库，备份极其简单：

```bash
# 备份
cp prisma/dev.db prisma/dev.db.backup

# 定时备份（cron）
0 2 * * * cp /app/prisma/dev.db /backup/dev.db.$(date +\%Y\%m\%d)
```

---

## 国内部署注意事项

如果部署在国内服务器，Docker 构建可能会慢：
- 设置国内镜像源：`/etc/docker/daemon.json` 中添加阿里云镜像加速
- npm 设置淘宝源：`RUN npm config set registry https://registry.npmmirror.com`

---

## 绑定域名 + HTTPS

使用 Caddy（最简单）：

```bash
# 安装 Caddy
apt install -y caddy

# 编辑 /etc/caddy/Caddyfile
your-domain.com {
    reverse_proxy localhost:3000
}

# 重启
systemctl restart caddy
```

Caddy 自动申请 Let's Encrypt 证书，零配置 HTTPS。
