# PlayerCommandEvent

| 字段名         | 数据类型 | 可能的值        | 说明         |
| :------------- | :------- | :-------------- | :----------- |
| `timestamp`    | `int`    | -               | 事件时间戳   |
| `post_type`    | `str`    | `message`       | 事件类型     |
| `event_name`   | `str`    | `PlayerCommandEvent` | 事件名   |
| `server_name`  | `str`    | -               | 服务器名称   |
| `server_version`| `str`   | -               | 服务器版本   |
| `server_type`  | `str`    | -               | 服务器类型   |
| `sub_type`     | `str`    | `player_command`| 事件子类型   |
| `message_id`   | `str`    | -               | 消息 ID      |
| `raw_message`  | `str`    | -               | 原始消息内容 |
| `player`       | [`Player`](../model/player.md#player) | -               | 玩家对象     |
| `command`      | `str`    | -               | 玩家输入的命令内容 |

::: tip
[动态命令](../../../api/v2/dynamic-command.md)仍通过 `player_command` 监听。事件只表示玩家输入了命令，可能早于解析和权限检查，不能据此判断授权或执行成功。
:::

## 服务端支持情况

- 原版端独立程序不支持。当前两条开发线的 Velocity 适配器均有命令监听入口。
- `raw_message` 尽量保留平台提供的原文，可能包含前导斜杠。Forge 和 NeoForge 的 Brigadier 路径读取原始输入，旧版分词型平台可能只能重组命令，无法还原全部空白。
- `command` 为监听到的命令字符串，可通过 [subscribe_event.player_command 和 ignored_commands](../../../config/README.md) 配置监听与过滤。
