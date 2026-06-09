# Property Repair Backend

物业报修工单系统后端，用于支持业主报修、派单协同、维修回访、超时预警与服务评价。

## 项目定位

该项目面向社区物业、园区物业和商业楼宇运营，后续将支持：

- 业主提交报修、上传图片与预约上门
- 物业客服派单、维修班组接单与转单
- 超时升级、主管介入、回访与评价管理
- 对接物业后台、业主端和维修人员端

## 当前初始化范围

- 使用 TypeScript 构建服务骨架
- 建立 `bootstrap` 与 `modules/repair` 模块目录
- 打通路由层与业务层的真实调用关系
- 实现工单派工建议的最小闭环接口

## 当前调用关系

- `src/bootstrap/server.ts` 启动 HTTP 服务
- `src/modules/repair/controller.ts` 负责路由与请求解析
- `src/modules/repair/service.ts` 根据问题类型与紧急程度生成派工建议

## 已初始化接口

- `GET /health`
- `POST /api/v1/repairs/dispatch-suggestion`

## 下一阶段计划

- 增加工单状态流转、人员排班、上门记录和评价体系
- 增加文件上传、消息通知、角色权限与配置管理
- 增加数据库、测试与部署脚本

## 本地启动

```bash
npm install
npm run dev
npm run build
```
