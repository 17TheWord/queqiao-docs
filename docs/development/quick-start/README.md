# 快速开发流程

已有服务端插件或模组，想接入[鹊桥工具包](https://github.com/17TheWord/queqiao-core)？本节以 [Cleanroom 1.12.2](https://github.com/17TheWord/QueQiao/tree/dev/cleanroom/origin) 为例。要给鹊桥本体新增版本，请看[标准开发流程](../standard-dev/README.md)。

1. [初始化](./init.md)，引入 QueQiao Core。
2. 实现[平台上下文](./handle/api.md)，用[工具类](./utils/tool.md)转换玩家和消息组件。
3. 在[主类](./main-class.md)中启动 Runtime，按需[监听事件](./event-listener.md)。
4. 实现[命令执行上下文](./handle/command-return.md)，接入[命令](./commands.md)。

示例以 Core 0.8.x 为准。0.8.1 已提供动态命令注册与注销，0.8.2 的[参数与同步修复](../../api/v2/dynamic-command.md)尚在候选阶段，0.8.3 的[能力通知](../../events/v2/notice/server-capabilities.md)仍在开发中。

## 从 queqiao-tool 迁移

| 旧版 | QueQiao Core |
| --- | --- |
| `GlobalContext.init(...)`、`shutdown()` | `QueQiaoRuntime.create(context)`、`runtime.start()`、`runtime.shutdown()` |
| `GlobalContext.sendEvent(...)` | `runtime.sendEvent(...)` |
| 全局配置与日志 | `runtime.getConfig()`、`runtime.getLogger()` |
| `HandleApiService` | `AbstractPlatformContext` |
| `HandleCommandReturnMessageService` | `CommandExecutionContext` |
| `Tool.isIgnoredCommand(...)` | `runtime.utils.isIgnoredCommand(...)` |
