# 工具包示例

旧线 [ForgeTool](https://github.com/17TheWord/QueQiao/blob/dev/forge/origin/src/main/java/com/github/theword/queqiao/utils/ForgeTool.java) 与 [Cleanroom](../../quick-start/utils/tool.md) 的用途相同。以 `buildComponent` 为例，Forge 1.21 反序列化消息组件还需要服务端的 `registryAccess()`。

```java
// IF >= forge-1.21
//    public static MutableComponent buildComponent(JsonElement jsonElement) {
//        return Component.Serializer.fromJson(jsonElement, minecraftServer.registryAccess());
//    }
// ELSE IF >= forge-1.18
//    public static MutableComponent buildComponent(JsonElement jsonElement) {
//        return Component.Serializer.fromJson(jsonElement);
//    }
// ELSE
//    public static IFormattableTextComponent buildComponent(JsonElement jsonElement) {
//        return ITextComponent.Serializer.fromJson(jsonElement);
//    }
// END IF
```

在 `origin` 中保留条件注释，运行[初始化脚本](../README.md#本地构建)后查看对应版本的生成结果。
