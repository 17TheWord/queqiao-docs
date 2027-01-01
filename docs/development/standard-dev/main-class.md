# QueQiao 主类

在 [Forge 主类](https://github.com/17TheWord/QueQiao/blob/dev/forge/origin/src/main/java/com/github/theword/queqiao/QueQiao.java)中，构造模组时先注册监听器，服务端启动完成后再创建 Runtime。

```java
private static volatile QueQiaoRuntime runtime;
private static volatile PlatformContext platformContext;

private final EventProcessor eventProcessor = new EventProcessor(QueQiao::getPlatformContext);

public QueQiao() {
    MinecraftForge.EVENT_BUS.register(this);
    MinecraftForge.EVENT_BUS.register(eventProcessor);
}
```

`getPlatformContext()` 返回当前上下文，启动前和停服后为 `null`。在 `ServerStartedEvent` 中通过 `event.getServer()` 保存服务端实例，在 `ServerStoppingEvent` 中关闭 Runtime。Forge 1.16.5 使用对应的 `FMLServerStartedEvent` 和 `FMLServerStoppingEvent`。

启动、重载和关闭的写法见[主类编写](../quick-start/main-class.md)。
