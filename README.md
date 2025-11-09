# Community Secondhand - WeChat Mini Program (MVP)

## 说明
这是一个最小可用版本（MVP），基于微信云开发（CloudBase / 微信云函数 + 云数据库).
导入微信开发者工具后，请在 `miniprogram/app.js` 内将 `YOUR_CLOUD_ENV_ID` 替换为你创建的云环境 ID.

## 包含
- miniprogram/    小程序前端代码
- cloudfunctions/ 三个云函数：addGoods, getGoodsList, getGoodsDetail
- project.config.json

## 快速运行
1. 打开微信开发者工具 -> 导入项目 -> 选择本项目根目录
2. 在「云开发」面板创建环境或使用已有环境，复制环境 ID
3. 修改 `miniprogram/app.js` 中的 envId 并保存
4. 部署云函数（右键云函数文件夹 -> 上传并部署）
5. 数据库集合 `Goods` 会在首次插入时自动创建

## 注意
- 本示例用于快速验证功能闭环，生产级请补充：权限校验、图片鉴黄、举报机制、聊天/IM、隐私保护等.
