# BCST · 爆炒江湖恶搞人格测试

静态单页：`index.html` + `app.js` + `styles.css`，图片在 `images/`。

## GitHub Pages 开启方式

1. 仓库 **Settings → Pages**
2. **Build and deployment**：Source 选 **Deploy from a branch**
3. Branch 选 **main**，文件夹 **/ (root)**，保存
4. 约 1～2 分钟后访问：`https://qiaomu-nxy.github.io/BCST/`

（若仓库名或用户名不同，把 URL 里的路径改成你的即可。）

## 本地推送到 GitHub

在仓库目录执行：

```bash
git add .
git commit -m "更新说明"   # 有改动时
git push -u origin main
```

首次若远程已有 README 等提交，可先：

```bash
git pull origin main --allow-unrelated-histories
# 解决冲突后再 push
```
