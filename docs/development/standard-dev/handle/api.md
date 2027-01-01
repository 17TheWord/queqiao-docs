# 平台上下文实现

[Forge 的 PlatformContext](https://github.com/17TheWord/QueQiao/blob/dev/forge/origin/src/main/java/com/github/theword/queqiao/PlatformContext.java) 继承 `AbstractPlatformContext<MinecraftServer, Object, Object>`。组件与玩家的类型随版本变化，在方法内部按版本转换。

| 旧线 Forge | 消息组件 | 玩家 |
| --- | --- | --- |
| 1.16.5 | `ITextComponent` | `ServerPlayerEntity` |
| 1.18.2 及以上 | `Component` | `ServerPlayer` |

例如 `jsonToComponent` 可以直接交给[工具类](../utils/tool.md)，将各版本反序列化的差异留在 `buildComponent` 中。

```java
@Override
public Object jsonToComponent(JsonElement json) {
    return ForgeTool.buildComponent(json);
}
```

实现方法和可选接口见[平台上下文与能力声明](../../quick-start/handle/api.md)。动态命令需要把新定义同步到[游戏命令树](../commands.md)。
