# 命令

服务端启动后，通过 Runtime 创建 `CommandRouter`。

```java
CommandRouter<ICommandSender> router = runtime.createCommandRouter();
```

在对应回调中传入本次的[命令执行上下文](./handle/command-return.md)：

- 执行命令时调用 `router.execute(new ForgeCommandContext(sender), args)`。
- Tab 补全时返回 `router.tabComplete(new ForgeCommandContext(sender), args)` 的候选列表。

`args` 从 `/queqiao` 后的子命令开始。要添加固定子命令，继承 `CommandNode<NCS>` 实现 `onExecute`，通过 `router.getRootCommand().addChild(node)` 注册。首次执行或补全后命令树会冻结。

需要在 Runtime 启动前注册 Brigadier 命令树，或运行时同步[动态命令](../../api/v2/dynamic-command.md)，请看[游戏命令实现](../standard-dev/commands.md)。
