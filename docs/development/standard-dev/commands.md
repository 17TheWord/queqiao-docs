# 游戏命令实现

## 注册命令树

Forge 在 `RegisterCommandsEvent` 中注册 Brigadier 命令，此时 Runtime 可能还未启动。使用 `createDeferredCommandTree` 延迟获取当前 Runtime。以旧线 Forge 1.20.1 的 [CommandExecutor](https://github.com/17TheWord/QueQiao/blob/dev/forge/origin/src/main/java/com/github/theword/queqiao/command/CommandExecutor.java) 为例：

```java
RootCommand<Object> rootCommand =
        QueQiaoRuntime.createDeferredCommandTree(LOGGER, QueQiao::getRuntime);
LiteralCommandNode<CommandSourceStack> registered =
        event.getDispatcher().register(register(rootCommand));
```

返回的命令树已经冻结。`register` 是本体的方法，负责递归转换命令节点，执行时由 [ForgeCommandContext](./handle/command-return.md) 处理回执和权限。启动后才创建路由的平台可使用 [createCommandRouter](../quick-start/commands.md)。

## 同步动态命令

Core 0.8.1 提供 `syncDynamicCommands(List)`，默认不支持。0.8.2 候选保留旧接口，并增加 `syncDynamicCommands(List, BooleanSupplier, Predicate)`：

1. `definitions` 是当前的完整定义列表。只更新动态节点，保留内置命令。
2. 在实际修改平台命令表的线程上，提交前检查 `canCommit.getAsBoolean()`。旧接口只在调用前检查，切换线程后需要新重载拦截超时或停服后的提交。
3. 执行时用 `isActive.test(definition)` 检查绑定的定义是否仍有效，避免旧节点在断线或替换后继续执行。

只接收分词数组的平台可用 `DynamicCommandArguments.isValidInvocation` 校验参数，检查可见性与权限后用 `completeArguments` 补全。输入规则、生命周期与失败恢复见[动态命令注册与注销](../../api/v2/dynamic-command.md)。
