# Render 云酒馆部署

这个目录用于把 SillyTavern 部署到 Render，iPhone 可通过 HTTPS 地址访问。

## 方案

- 镜像：`ghcr.io/sillytavern/sillytavern:latest`
- 启动方式：基于官方镜像构建一个轻量 Dockerfile，启动前补齐持久磁盘里的默认设置文件。
- 默认内容检查：保持开启，用于在空持久磁盘上生成预设、主题、CSS、世界书等必要目录。
- 服务类型：Render Web Service
- 运行端口：`10000`
- 数据持久化：Render Persistent Disk，挂载到 `/home/node/app/data`
- 安全入口：Basic Auth
- 部署区域：`singapore`

## 部署步骤

1. 新建一个 GitHub 仓库，只放入 `cloud/render/render.yaml`，或把本项目推到 GitHub 后让 Render 读取这个 Blueprint。
2. 登录 Render，选择 Blueprint。
3. 选择包含 `render.yaml` 的仓库。
4. Render 提示填写 `SILLYTAVERN_BASICAUTHUSER_USERNAME` 时，填一个用户名。
5. `SILLYTAVERN_BASICAUTHUSER_PASSWORD` 已配置为自动生成；也可以在 Render 环境变量里手动改成自己的强密码。
6. 创建服务并等待部署完成。
7. Render 会给出一个 `https://...onrender.com` 地址，用 iPhone Safari 打开。

## 首次进入

1. 输入 Basic Auth 用户名和密码。
2. 进入 SillyTavern 后配置模型 API。
3. 导入角色卡。
4. 测试三轮对话，确认角色开场、称呼、设定和语气稳定。

## 重要提醒

- Render 持久磁盘需要付费 Web Service；没有持久磁盘时，聊天记录和角色卡可能在重启或重新部署后丢失。
- API Key 建议只在 SillyTavern 网页内填写，避免写入仓库。
- 云端地址会暴露到公网，Basic Auth 必须开启。
- 如果使用自定义域名，建议部署成功后再启用 host whitelist。

## 维护

- 更新 SillyTavern：在 Render 后台手动重新部署，镜像会拉取 `latest`。
- 备份数据：在 SillyTavern 网页中使用 full data backup，下载备份文件。
- 换密码：在 Render 服务的 Environment 页面修改 `SILLYTAVERN_BASICAUTHUSER_PASSWORD`，然后 redeploy。
