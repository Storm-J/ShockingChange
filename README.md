# Kanban Dashboard

基于 Vue 3 和 ECharts 的看板项目，包含效率看板和质量看板两个视图。

## 项目结构

- `Efficiency.html` 转换为 `/src/views/EfficiencyView.vue`
- `Quality.html` 转换为 `/src/views/QualityView.vue`
- 使用 Vue Router 进行页面导航
- 使用 Vite 作为构建工具

## 安装与运行

由于当前环境的 PowerShell 执行策略限制，可能需要先设置执行策略：

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

然后安装依赖并启动开发服务器：

```bash
cd C:\Users\storm\Desktop\subject\Kanban\vue-kanban
npm install
npm run dev
```

应用将在 http://localhost:3000 自动打开。