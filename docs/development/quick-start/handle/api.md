# 平台上下文实现

`PlatformContext` 继承 `AbstractPlatformContext<S, C, P>`，其中 `S` 为服务端实例，`C` 为消息组件，`P` 为玩家。构造时调用 `super(server)`，以 [Cleanroom](https://github.com/17TheWord/QueQiao/blob/dev/cleanroom/origin/src/main/java/com/github/theword/queqiao/PlatformContext.java) 为例，三个类型分别为 `MinecraftServer`、`ITextComponent` 和 `EntityPlayerMP`。

| 必须实现的方法 | 说明 |
| --- | --- |
| `getServerType()`、`getServerVersion()` | 平台类型和服务端版本 |
| `jsonToComponent(JsonElement)` | 将 JSON 转为平台消息组件 |
| `getPlayers()` | 在线玩家集合 |
| `getPlayerName(P)`、`getPlayerUUID(P)`、`getPlayerModel(P)` | 玩家名、UUID 和玩家模型 |
| `broadcast(C)`、`sendPrivateMessage(P, C)` | 广播与私聊，返回 `PlatformResult<Void>` |

按平台能力覆盖 `sendTitleComponent`、`sendActionBarComponent`、`executeConsoleCommand`、`getWorlds`、`getServerPerformance` 和 [syncDynamicCommands](../../standard-dev/commands.md)，默认返回 `UNSUPPORTED`。Core 可能从 WebSocket 工作线程调用这些方法，需要主线程的操作由平台负责调度。

## 平台能力声明

Core 0.8.3 开发版中，平台可按需实现 `PlatformCapabilityProvider` 和 `QueQiaoVersionProvider`。例如仅声明支持标题，版本取自本体的 `QueQiao.VERSION`：

```java
@Override
public Map<String, Support> platformApiSupport() {
    return Collections.singletonMap("send_title", Support.SUPPORTED);
}

@Override
public String getQueQiaoVersion() {
    return QueQiao.VERSION;
}
```

- `Support` 为 `PlatformCapabilityProvider` 的内部枚举。用内置 API 主名声明，明确不支持时填 `UNSUPPORTED`。未声明、读取失败、自定义 API（含同名替换）按 `UNKNOWN` 处理。内置 `get_status` 和 `send_rcon_command` 的支持情况由 Core 提供。
- 两个接口均只读取已有的本地信息，支持并发访问，不执行命令、查询游戏状态、等待主线程或发起网络探测。旧平台可以不实现。
- 本体版本未提供、为空白或读取时抛出运行时异常，按未知处理。Core 版本来自构建时的 `projectVersion`。合并 JAR 时请保留 `META-INF/io.github.17theword.queqiao/core/version.txt`，资源缺失或不可读时不会改用外层 Manifest。

对接端收到的内容见 [ServerCapabilitiesEvent](../../../events/v2/notice/server-capabilities.md)。

## Extension SPI

从 Core 0.7.0-beta.3 起，附属模块可在宿主创建 Runtime 时注册 API，无需另建 Runtime 或 WebSocket。假设 `pingApi` 是附属模块实现的 `Api<?, ?>` 实例：

```java
QueQiaoExtension extension = registry -> registry.registerApi(pingApi);
```

宿主负责发现扩展，将包含上述扩展的集合 `discoveredExtensions` 传给[主类](../main-class.md)中的创建方法：

```java
QueQiaoRuntime created = QueQiaoRuntime.create(
        null, context, null, discoveredExtensions);
```

Core 依次装配默认 API、`apiConfigurer` 的改动和扩展 API，共用同一个 `ProtocolRouter`、响应格式、`echo` 和 WebSocket。名称冲突会导致创建失败。

`QueQiaoExtensionContext` 只开放 `registerApi`，装配结束后再注册会抛出 `IllegalStateException`。当前不支持运行时加载或卸载扩展。
