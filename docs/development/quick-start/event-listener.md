# 事件监听

以 Cleanroom 玩家加入为例，监听器在模组构造阶段注册。通过 `Supplier<PlatformContext>` 延迟获取[主类](./main-class.md)保存的上下文。

```java
@SubscribeEvent
public void onPlayerJoin(PlayerEvent.PlayerLoggedInEvent event) {
    PlatformContext context = contextSupplier.get();
    if (context == null || event.isCanceled()) return;

    QueQiaoRuntime runtime = context.getRuntime();
    if (!runtime.getConfig().get(ConfigKeys.SubscribeEvent.PLAYER_JOIN)) return;

    PlayerModel player = context.getPlayerModel((EntityPlayerMP) event.player);
    runtime.sendEvent(new PlayerJoinEvent(player));
}
```

`getRuntime()` 由本例的 `PlatformContext` 提供。其他[玩家事件](../../events/v2/README.md)同样先检查对应的订阅开关，命令输入还需[过滤忽略的命令](../standard-dev/event-listener.md)。
