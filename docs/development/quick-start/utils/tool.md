# 工具类

将平台对象转成 Core 模型的方法可以放在工具类中。以 [ForgeTool](https://github.com/17TheWord/QueQiao/blob/dev/cleanroom/origin/src/main/java/com/github/theword/queqiao/utils/ForgeTool.java) 为例：

- `getForgePlayer` 将 `EntityPlayerMP` 转为 [Player](../../../events/v2/model/player.md)，供事件和玩家查询使用。
- `getForgeAchievement` 读取进度信息，标题和描述交给 `context.parseTranslateModel(...)` 解析。
- `buildComponent` 调用原版方法反序列化消息组件，供[平台上下文](../handle/api.md)使用。

```java
public static ITextComponent buildComponent(JsonElement jsonElement) {
    return ITextComponent.Serializer.fromJsonLenient(jsonElement.toString());
}
```
