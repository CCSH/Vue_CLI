# Vue2 + JavaScript 基础框架

开箱即用的 Vue 2 + Element UI 项目中后台骨架，已配置好请求封装、路由鉴权、状态管理与本地 Mock，可直接在此基础上开发业务。

## 快速开始

```bash
npm install     # Node >= 14
npm run serve   # 默认 http://localhost:8080
npm run build   # 生产构建
```

演示账号：`admin` / `123456`（由 `src/api/mock.js` 提供）

## 目录结构

```
src
├── api
│   ├── index.js        # 接口定义（按领域分组）
│   └── mock.js         # 本地 Mock 实现
├── assets/css          # global（重置）/ common（工具类）
├── layouts/Layout.vue  # 后台布局：侧边栏 + 顶栏 + 内容区
├── router
│   ├── index.js        # 路由表
│   └── permission.js   # 登录校验 / 页面标题
├── store
│   └── modules         # app（布局状态）/ user（登录态）
├── utils
│   ├── request.js      # axios 实例与拦截器
│   ├── http.js         # get/post/upload/download 封装
│   ├── cookie.js       # Cookie 工具 + 登录凭证读写
│   ├── validate.js     # 校验规则与输入过滤
│   └── tool.js         # 全局工具插件（$utils + filters）
└── views               # Login / Home / NotFound
```

## 环境变量

| 变量 | 说明 |
| --- | --- |
| `VUE_APP_TITLE` | 页面标题 |
| `VUE_APP_BASE_API` | 接口前缀，同时作为 devServer 代理标识，可留空 |
| `VUE_APP_BASE_URL` | 代理目标地址，留空则不启用代理 |
| `VUE_APP_USE_MOCK` | 是否启用本地 Mock |
| `VUE_APP_REQUEST_TIMEOUT` | 请求超时时间（毫秒） |

> 关闭 Mock 时构建阶段会通过 `IgnorePlugin` 把 `@/api/mock` 从依赖图剔除，`mockjs` 不会进入产物。

## 新增一个页面

1. 在 `src/views` 下创建页面组件；
2. 在 `src/router/index.js` 的 `Layout` 子路由中注册：

```js
{
  path: 'order',
  name: 'order',
  component: () => import('@/views/Order.vue'),
  meta: { title: '订单管理', icon: 'el-icon-s-order' },
}
```

侧边栏菜单、面包屑与 `document.title` 会自动生效。不需要登录的页面加 `meta: { noAuth: true }`。

## 发起请求

```js
import http from '@/utils/http'

const list = await http.get('/list.json', { page: 1 })       // GET，参数进 query
await http.post('/user/save', { name: '张三' })               // POST
await http.get('/api', {}, { silent: true })                  // 关闭错误提示
await http.upload('/file/upload', formData)                    // 上传
const blob = await http.download('/file/export', { id: 1 })    // 下载
```

约定：后端返回 `{ code, data, message }`，`code` 为 `200`/`0` 视为成功，也可直接返回业务数据。
超时与常见 HTTP 状态码均有中文提示。

**关于登录态**：

- token 与用户信息保存在 Cookie 中，有效期 7 天（`src/utils/cookie.js` 的 `CREDENTIAL_OPTIONS`），关闭浏览器后仍保留，下次打开免登录。
- 这个 7 天只是"浏览器保留多久"，**不是前端判断过期**：token 是否失效完全由服务端校验，前端不解析、不计算有效期。
- 仅在收到 `401` 时兜底：清除本地凭证并跳转 `/login?redirect=当前路径`，并发请求只处理一次。

接口统一写在 `src/api/index.js`：

```js
export const userApi = {
  getProfile: params => http.get('/user/profile', params),
}
```

## 工具方法

```html
<span>{{ 1234.5 | currency }}</span>
<span>{{ row.time | formatDate('YYYY-MM-DD') }}</span>
```

```js
this.$utils.formRule('phone', { required: true })   // 生成 el-form 校验规则
this.$utils.filterInput(value, 'amount')            // 输入过滤
this.$utils.debounce(this.query, 500)               // 防抖
this.$utils.throttle(this.scroll, 300)              // 节流
this.$utils.downloadBlob(blob, 'export.xlsx')       // 下载
```

可用校验类型：`account`、`amount`、`chinese`、`digits`、`integer`、`number`、`positiveInteger`、`phone`、`telephone`、`idCard`、`email`、`password`。

## 代码检查

```bash
npm run lint      # 检查
npm run lint:fix  # 自动修复
```
