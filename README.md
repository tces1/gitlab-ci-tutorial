# GitLab CI/CD 完整教程

可直接部署到 GitHub Pages 的纯静态中文教程。

## 本地预览

直接打开 `index.html`，或在项目目录运行：

```bash
python3 -m http.server 8080
```

然后访问 <http://localhost:8080>。

## 发布到 GitHub Pages

### 方式一：用户站点

1. 在 GitHub 创建名为 `<你的用户名>.github.io` 的公开仓库。
2. 在本目录运行：

```bash
git init
git add .
git commit -m "docs: publish GitLab CI tutorial"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<你的用户名>.github.io.git
git push -u origin main
```

3. 等待 GitHub Pages 部署，访问 `https://<你的用户名>.github.io/`。

### 方式二：项目站点

1. 创建任意名称的 GitHub 仓库并推送本目录。
2. 进入仓库 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. 选择 `main` 分支和 `/ (root)` 目录并保存。
5. 访问 `https://<你的用户名>.github.io/<仓库名>/`。

网站使用相对路径，因此同时支持用户站点和项目站点。

## 文件说明

- `index.html`：教程正文和页面结构。
- `styles.css`：响应式布局、亮色/暗色主题。
- `script.js`：章节搜索、代码复制、导航和本地进度。
- `.nojekyll`：让 GitHub Pages 直接发布静态文件。

该网站不使用构建工具、CDN、框架或后端服务。
