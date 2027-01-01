# 命令执行上下文

旧线 Forge 的 `ForgeCommandContext` 继承 [CommandExecutionContext](../../quick-start/handle/command-return.md)，使用 `Object` 接收原生命令来源。在 `reply` 和 `hasPermission` 中，1.16.5 转为 `CommandSource`，1.18.2 及以上转为 `CommandSourceStack`。

例如 Forge 1.20.1：

```java
@Override
public void reply(String message) {
    ((CommandSourceStack) nativeSource).sendSystemMessage(Component.literal(message));
}

@Override
public boolean hasPermission(String permission) {
    return ((CommandSourceStack) nativeSource).hasPermission(CommandConstant.MOD_PERMISSION_LEVEL);
}
```

如需获取玩家，先判断命令来源的实体类型，再通过 [ForgeTool](../utils/tool.md) 转换。
