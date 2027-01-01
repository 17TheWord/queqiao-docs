# 动态命令注册与注销

Core 0.8.1 已提供注册与注销接口。下文的参数、补全及失败恢复行为以 0.8.2 候选为准，需本体对应平台接入。原版端独立程序不支持动态命令。

动态命令在 `/queqiao` 下为对接端添加子命令。玩家输入仍通过 [PlayerCommandEvent](../../events/v2/message/player-command-event.md) 监听，对接端自行实现业务。

## register_command

```json
{
    "api": "register_command",
    "data": {
        "name": "team",
        "description": "组队",
        "listed": true,
        "requires_permission": false,
        "lifecycle": "connection",
        "children": [
            {
                "name": "invite",
                "arguments": [
                    {"name": "player", "type": "WORD", "suggestions": ["Alex", "Steve"]},
                    {"name": "note", "type": "STRING"}
                ]
            }
        ]
    },
    "echo": "team-register"
}
```

示例命令为 `/queqiao team invite Alex "一起探索"`。

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | string | 必填 | 命令名，1 至 32 个小写字母、数字、下划线或连字符。根节点保留名为 `queqiao`、`help`、`reload`、`server`、`client`、`callback` |
| `description` | string | 空 | 帮助文本，最多 256 字符 |
| `listed` | boolean | true | 是否出现在帮助及补全中 |
| `requires_permission` | boolean | false | 动态命令是否额外要求权限 |
| `lifecycle` | string | connection | 生命周期 |
| `children` | array | 空 | 子命令节点，根以下最多 3 层，整个定义最多 32 个节点 |
| `arguments` | array | 空 | 叶子节点参数，最多 8 个。每项包含 `name`、`type`、可选 `required` 和 `suggestions` |

同一节点不能同时声明参数和子命令。同级子命令不能重名，同一节点的参数名也不能重复。

当前不支持可选参数。`required` 缺省为 true，每个参数的 `suggestions` 最多填 64 个原始值，仅用于补全，不限制合法输入。`STRING` 补全时按需加引号和转义。

### 参数与补全

- `WORD` 仅允许 ASCII 字母、数字及 `_-.+`。
- `STRING` 允许一个 WORD，或使用单引号、双引号包裹的字符串。中文和带空格文本应使用引号。转义仅允许匹配的引号和反斜杠。
- `GREEDY_STRING` 消耗剩余参数，必须放在最后。
- 执行时命令路径中的字面量区分大小写。注册定义使用小写名称，注销时注册表按名称不区分大小写查找。
- 只收到分词结果的平台可能丢失连续空白。引号闭合后可以补全下一参数，未闭合且跨多个分词时无法安全替换，可能不提供补全。
- `listed=false` 隐藏帮助及补全，不改变命令的执行权限。
- 平台原有根命令权限仍生效，例如 GTNH 与 Cleanroom 的根命令需要 OP 等级 2。设置 `requires_permission=false` 不会放宽根命令权限。

### 生命周期

| 值 | 行为 |
| --- | --- |
| connection | 仅归属连接可更新、注销，断开时失效。同地址重连是新连接 |
| session | 随本次 Runtime 存活，允许其他连接更新、注销 |
| persistent | 写入 `custom-commands.json`，跨服务器重启恢复，允许其他连接更新、注销 |

单连接最多持有 32 个 connection 命令，整个注册表最多 256 个命令。

### 返回示例

```json
{
    "api": "register_command",
    "post_type": "response",
    "code": 200,
    "status": "SUCCESS",
    "message": "success",
    "data": "team",
    "echo": "team-register"
}
```

| 状态码 | 含义 |
| --- | --- |
| 200 | 已注册或更新 |
| 400 | 定义或参数非法、超过数量限制或 connection 缺少活动连接 |
| 409 | 名称保留或被其他连接占用 |
| 503 | 平台不支持、同步失败（含超时）或持久化失败 |

## unregister_command

```json
{
    "api": "unregister_command",
    "data": {"name": "team"},
    "echo": "team-unregister"
}
```

成功返回 200，`data` 为命令名。名称为空返回 400，命令不存在返回 404，其他连接持有返回 409，平台同步或写盘失败返回 503。

注册或注销时同步、写盘失败会恢复原定义。平台命令表可能稍后才恢复，Core 在后台重试同步最新快照。断开连接后，该连接持有的 `connection` 命令立即失效。停服时取消重试、清理平台命令表，保留持久化文件。

## 事件和权限

动态命令不新增执行成功事件。部分平台在解析或检查权限前就会发出 `player_command`，对接端仍需自行校验权限、参数和目标。平台适配见[游戏命令实现](../../development/standard-dev/commands.md)。
