# PlayerDeathEvent

| 字段名           | 数据类型                                                 | 可能的值           | 说明                                                          |
| :--------------- | :------------------------------------------------------- | :----------------- | :------------------------------------------------------------ |
| `timestamp`      | `int`                                                    | -                  | 事件时间戳                                                    |
| `post_type`      | `str`                                                    | `notice`           | 通知事件类型                                                  |
| `event_name`     | `str`                                                    | `PlayerDeathEvent` | 事件名                                                        |
| `server_name`    | `str`                                                    | -                  | 服务器名称                                                    |
| `server_version` | `str`                                                    | -                  | 服务器版本                                                    |
| `server_type`    | `str`                                                    | -                  | 服务器类型                                                    |
| `core_version`、`queqiao_version` | `str` 或 `null` | - | 可选，见[事件根级字段](../README.md#事件根级字段) |
| `sub_type`       | `str`                                                    | `player_death`     | 事件子类型                                                    |
| `player`         | [`Player`](../model/player.md#player)                    | -                  | 玩家对象                                                      |
| `death`          | [`Death`](#death) / [`Translate`](../model/translate.md) | -                  | 死亡详情 (`0.4.1+` 采用 [`Translate`](../model/translate.md)) |

## JSON 示例

```json
{
  "event_name": "PlayerDeathEvent",
  "post_type": "notice",
  "sub_type": "player_death",
  "timestamp": 1798761600,
  "server_name": "Server",
  "server_type": "spigot",
  "server_version": "1.20.1",
  "core_version": "0.8.3-SNAPSHOT",
  "queqiao_version": null,
  "player": {"nickname": "Alex"},
  "death": {"key": null, "args": null, "text": "Alex fell from a high place"}
}
```

## Death

| 字段名 | 数据类型    | 可能的值 | 说明           |
| :----- | :---------- | :------- | :------------- |
| `key`  | `str`       | -        | 用于翻译的 Key |
| `args` | `list[str]` | -        | 翻译参数列表   |
| `text` | `str`       | -        | 死亡消息内容   |

::: tip
可通过以下方式拼接成玩家死亡消息

```python
death_message = f"[{event.server_name}] {event.death.text}"

[Server] 玩家A was slain by Zombie
```

:::

## 服务端支持情况

- 不支持 `原版端`、`Velocity`
