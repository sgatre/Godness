# 酒馆AI聊天环境

本目录当前用于维护**云端 SillyTavern 部署资料**和**AI角色卡素材**。本地 SillyTavern 环境已移除，日常访问以 Render 提供的 HTTPS 地址为准。

## 云酒馆

Render 部署包位于：

```text
C:\Users\wangtianzhi\Documents\a\cloud\render
```

入口文件：

```text
C:\Users\wangtianzhi\Documents\a\cloud\render\render.yaml
```

部署后使用 Render 提供的 HTTPS 地址访问。移动端可直接用 iPhone Safari 打开云端地址。

## 目录

- `cloud\render\`：Render 部署配置。
- `role-cards\`：待整理或待导入的角色卡素材。
- `inbox\`：临时收件与待处理材料。

## 角色卡入口

待整理角色卡可以先放到：

```text
C:\Users\wangtianzhi\Documents\a\role-cards
```

在云端 SillyTavern 页面中进入角色管理或导入入口，按界面提示导入角色卡文件。常见格式包括 PNG 角色卡和 JSON 角色卡。

## API 设置

进入云端 SillyTavern 页面后，在 API 或连接设置中配置模型供应商。密钥建议只保存在 Render 环境变量或云端配置中，文档里保留配置说明即可。

## 本地环境状态

本地 SillyTavern 环境已清理，以下本地组件已移除：

- `SillyTavern\`
- `.tools\`
- `.npm-cache\`
- `start-sillytavern.ps1`
- `start-sillytavern.cmd`
- `run-sillytavern-logged.ps1`
- 本地运行日志和安装记录

后续需要本地调试时，再按新目标重新搭建。

## 常见问题

- 云端页面无法访问：检查 Render 服务状态、部署日志和公开访问地址。
- API 无法连接：检查模型供应商密钥、Render 环境变量、SillyTavern API 设置。
- 角色卡导入失败：确认文件格式为 SillyTavern 支持的 PNG 角色卡或 JSON 角色卡。
