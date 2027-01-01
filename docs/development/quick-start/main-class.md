# QueQiao 主类

服务端启动完成后再连接 RCON、启动 WebSocket。以 Cleanroom 的 `FMLServerStartedEvent` 为例，`minecraftServer` 是先前保存的服务端实例。

```java
PlatformContext context = new PlatformContext(minecraftServer);
QueQiaoRuntime created = QueQiaoRuntime.create(context);
context.bindRuntime(created);
created.start();

platformContext = context;
runtime = created;
```

`QueQiaoRuntime` 位于 `io.github.theword.queqiao.core.runtime`。`bindRuntime` 是本例[平台上下文](./handle/api.md)中自定义的方法，方便读取消息前缀。`start()` 成功后再将实例交给监听器和命令使用。启动失败时 Core 会尝试清理已启动的资源，重试需创建新实例。

服务端关闭前释放资源，清空引用：

```java
QueQiaoRuntime current = runtime;
if (current != null) {
    current.shutdown();
}
runtime = null;
platformContext = null;
```

实例非空时，关闭后可通过 `current.getShutdownFailures()` 查看清理时发现的问题。

## 配置与重载

需要注册配置项或调整默认 API 时，将上面的创建语句换成 `QueQiaoRuntime.create(configurer, context, apiConfigurer)`。第一个回调接收 `ConfigRegistry`，启动时注册表会冻结。最后一个回调可对 `DefaultApis` 提供的列表进行增删。两者均可传 `null`，默认启用内置路由，未注册的接口返回 `404`。

启动时从平台数据目录读取 [config.yml](../../config/README.md)。读取配置使用 `runtime.getConfig().get(ConfigKeys.SERVER_NAME)`，修改文件后调用 `runtime.reload()`。返回的 `ReloadResult.getMessages()` 可用于展示进度，连接是否就绪还要看实际连接状态。

- 正常重载保留 `Config` 实例，已有工具与路由能读到新值。解析或校验失败时保留旧值和配置文档。
- 配置提交后，即使组件更新或端点恢复失败，也不会撤销新值。暂停失败时仍会尝试恢复 WebSocket，恢复也失败时可检查原异常的 `getSuppressed()`。

::: details 测试中替换配置
`setConfig` 只替换引用，供工具和测试使用。请沿用当前注册表，避开启动、重载和关闭过程。它不会切换连接、注册表或配置文档。

后续重载更新替换后的实例。默认控制台 API、延迟命令树和新路由读取当前配置，WebSocket 管理器在创建或重启时接收配置。已建路由仍持有原引用，`RuntimeUtils` 即使在启动前替换配置也保留构造时的实例。
:::
