# PlayerQuitEvent

| 字段名         | 数据类型 | 可能的值        | 说明         |
| :------------- | :------- | :-------------- | :----------- |
| `timestamp`    | `int`    | -               | 事件时间戳   |
| `post_type`    | `str`    | `notice`        | 通知事件类型 |
| `event_name`   | `str`    | `PlayerQuitEvent` | 事件名     |
| `server_name`  | `str`    | -               | 服务器名称   |
| `server_version`| `str`   | -               | 服务器版本   |
| `server_type`  | `str`    | -               | 服务器类型   |
| `core_version`、`queqiao_version` | `str` 或 `null` | - | 可选，见[事件根级字段](../README.md#事件根级字段) |
| `sub_type`     | `str`    | `player_quit`   | 事件子类型   |
| `player`       | [`Player`](../model/player.md#player) | -               | 玩家对象     |

## JSON 示例

```json
{
  "event_name": "PlayerQuitEvent",
  "post_type": "notice",
  "sub_type": "player_quit",
  "timestamp": 1798761600,
  "server_name": "Server",
  "server_type": "spigot",
  "server_version": "1.20.1",
  "core_version": "0.8.3-SNAPSHOT",
  "queqiao_version": null,
  "player": {"nickname": "Alex"}
}
```

::: tip
可通过以下方式拼接成玩家退出消息

```python
quit_message = f"[{event.server_name}] {event.player.nickname} 离开了游戏"

[Server] 玩家A 离开了游戏
```

:::
