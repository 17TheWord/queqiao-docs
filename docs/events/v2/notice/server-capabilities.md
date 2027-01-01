# ServerCapabilitiesEvent

::: tip 版本提示
Core 0.8.3 开发中。通知只发给新建立的连接，列出本次连接时已注册的 API。
:::

## 发送时机

[WebSocket](../../../integration/connect.md) 总开关 `enable` 开启时，正向连接在 `WsServer.validateHandshake` 通过后、反向连接在 `WsClient.onOpen` 时异步发送。升级被拒绝时不发送。

每条物理连接至多尝试一次，重连后重新采集。队列满或发送失败可能收不到，暂停、重载或关闭会使旧任务失效，已入发送队列的帧无法撤回。连接期间配置或 RCON 状态变化不会持续推送。

## 示例

以下平台只注册了部分 API，未提供鹊桥本体版本。

```json
{
  "event_name": "ServerCapabilitiesEvent",
  "post_type": "notice",
  "sub_type": "server_capabilities",
  "timestamp": 1798761600,
  "server_name": "Server",
  "server_type": "spigot",
  "server_version": "1.20.1",
  "core_version": "0.8.3-SNAPSHOT",
  "queqiao_version": null,
  "apis": [
    {"name": "broadcast", "aliases": ["send_msg"], "support": "supported", "state": "supported"},
    {"name": "get_world_list", "aliases": [], "support": "unsupported", "state": "unsupported"},
    {"name": "send_title", "aliases": [], "support": "unknown", "state": "unknown"},
    {"name": "send_command", "aliases": [], "support": "unknown", "state": "disabled"},
    {"name": "send_rcon_command", "aliases": [], "support": "supported", "state": "temporarily_unavailable"}
  ]
}
```

## 字段说明

| 字段名 | 类型 | 说明 |
| --- | --- | --- |
| `event_name`、`post_type`、`sub_type` | string | 必填，取值同上 |
| `timestamp` | integer | 必填，Unix 时间戳，单位为秒 |
| `server_name`、`server_type`、`server_version` | string 或 null | 必填，依次为服务端名称、类型和服务端版本，未知时为 `null` |
| `core_version`、`queqiao_version` | string 或 null | 可选，分别为 Core 构建版本和鹊桥插件或模组版本。已知时为非空白字符串，未知时输出 `null`，缺失同样按未知处理 |
| `apis` | array | 必填，每个已注册的主名只出现一次，未注册的 API 不列出，无路由时为 `[]` |

`apis` 中每项的以下四个字段均必填，数组顺序无意义。

| 字段名 | 说明 |
| --- | --- |
| `name` | API 主名 |
| `aliases` | 不重复的别名数组，无别名时为 `[]`。别名与主名共用支持情况和状态 |
| `support` | `supported` 支持、`unsupported` 不支持、`unknown` 未知 |
| `state` | 通常与 `support` 一致。控制台命令或 RCON 被配置关闭时为 `disabled`，RCON 已启用但尚无可用连接时为 `temporarily_unavailable` |

三个版本各自独立，按实际字段判断能力。通知无需应答，也不保证是第一帧。请忽略未知事件和新增字段，遇到未知状态按未知处理。没有通知时沿用原有调用流程，权限和调用结果以实际响应为准。

[JSON Schema](https://github.com/17TheWord/queqiao-core/blob/dev/src/main/resources/META-INF/io.github.17theword.queqiao/core/server-capabilities.schema.json) 使用 Draft 2020-12，随 Core JAR 分发。平台接入见[能力声明](../../../development/quick-start/handle/api.md#平台能力声明)。
