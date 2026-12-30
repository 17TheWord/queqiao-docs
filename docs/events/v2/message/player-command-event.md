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
可以监听命令输入，并搭配 RCON 或动态命令实现交互业务。各平台的事件触发时机不同，部分平台在命令解析和权限检查前已发布输入事件。对接端需要独立验证权限、参数和目标，不得将收到事件当作命令授权或执行成功的凭证。
:::

## 服务端支持情况

- 不支持 `原版端`、`Velocity`
- `raw_message` 尽可能保留平台提供的原始输入，可能包含前导斜杠。旧版分词型平台可能只能重组命令字符串。
- Core 0.8.2 候选的动态命令仍使用该事件。详见 [动态命令注册与注销](../../../api/v2/dynamic-command.md)。
