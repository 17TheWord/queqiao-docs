# 命令执行上下文

每次执行或补全命令时，使用平台的原生命令来源创建 `CommandExecutionContext<NCS>`。以 Cleanroom 的 `ICommandSender` 为例：

```java
public final class ForgeCommandContext extends CommandExecutionContext<ICommandSender> {
    public ForgeCommandContext(ICommandSender nativeSource) {
        super(nativeSource);
    }

    @Override
    public void reply(String message) {
        nativeSource.sendMessage(new TextComponentString(message));
    }

    @Override
    public boolean hasPermission(String permission) {
        return nativeSource.canUseCommand(
                CommandConstant.MOD_PERMISSION_LEVEL, BaseConstant.COMMAND_HEADER);
    }
}
```

`nativeSource` 是非空的 `public final` 字段，只在本次调用中使用。支持权限节点的平台可直接检查 `permission`。需要玩家信息时可覆盖 `getPlayerModel()`，非玩家来源返回 `null`。
