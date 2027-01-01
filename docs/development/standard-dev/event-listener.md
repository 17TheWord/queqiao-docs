# 事件监听器

在 `EventProcessor` 中通过[主类](./main-class.md)传入的 `Supplier` 获取当前平台上下文。尚未就绪、事件已取消或对应的订阅开关关闭时直接返回。玩家加入的处理见[事件监听](../quick-start/event-listener.md)。

## 玩家命令

以 Forge 的 `CommandEvent` 为例，确认命令来自玩家并取得 `PlayerModel player` 后，保留 Brigadier 提供的原始输入：

```java
String rawMessage = event.getParseResults().getReader().getString();
String command = runtime.utils.isIgnoredCommand(rawMessage);
if (command.isEmpty()) return;

runtime.sendEvent(new PlayerCommandEvent(player, "", rawMessage, command));
```

`isIgnoredCommand` 返回字符串。它会去掉首尾空白和一个前导 `/`，命中忽略列表时返回空串。动态命令沿用 [PlayerCommandEvent](../../events/v2/message/player-command-event.md)，执行回调中无需再发一次。
