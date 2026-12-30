# 动态命令注册与注销

适用于 Core 0.8.2 候选及接入该能力的鹊桥本体。正式版发布后请按本体版本确认平台支持情况。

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
| `name` | string | 必填 | 命令名，1 至 32 个小写字母、数字、下划线或连字符。不能使用内置保留名 |
| `description` | string | 空 | 帮助文本，最多 256 字符 |
| `listed` | boolean | true | 是否出现在帮助及补全中 |
| `requires_permission` | boolean | false | 动态命令是否额外要求权限 |
| `lifecycle` | string | connection | 生命周期 |
| `children` | array | 空 | 子命令节点，根以下最多 3 层，整个定义最多 32 个节点 |
| `arguments` | array | 空 | 叶子节点参数，最多 8 个。每项包含 `name`、`type`、可选 `required` 和 `suggestions` |

当前不支持可选参数。`required` 缺省为 true，`suggestions` 每项最多 64 个候选值，仅提供补全提示。候选值不限制合法输入。

### 参数与补全

- `WORD` 仅允许 ASCII 字母、数字及 `_-.+`。
- `STRING` 允许一个 WORD，或使用单引号、双引号包裹的字符串。中文和带空格文本应使用引号。转义仅允许匹配的引号和反斜杠。
- `GREEDY_STRING` 消耗剩余参数，必须放在最后。
- 执行时命令路径中的字面量区分大小写。注册定义使用小写名称，注销时注册表按名称不区分大小写查找。
- 在仅能获取分词后参数的平台上，连续空白可能已被平台折叠。完整的引号参数可以继续补全下一参数，当前参数以引号开始时可补全并转义候选值。未闭合且跨多个分词的引号参数可能没有安全的完整替换范围，因此不提供该场景的补全。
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
| 400 | 定义或参数非法 |
| 409 | 名称保留或被其他连接占用 |
| 503 | 平台不支持、同步超时或持久化失败 |

注册失败时旧定义保持有效，平台命令表可能需要后台重试恢复。失效的旧节点应拒绝执行。

## unregister_command

```json
{
    "api": "unregister_command",
    "data": {"name": "team"},
    "echo": "team-unregister"
}
```

成功返回 200，`data` 为命令名。不存在返回 404，其他连接持有返回 409，定义非法返回 400，平台同步或写盘失败返回 503。

## 事件和权限

`player_command` 的发布时点与平台的命令监听机制有关。例如 Brigadier 平台可能在解析或权限检查之前广播玩家的输入。对接端收到此事件后必须自行验证业务权限、参数和目标，不能仅凭收到事件判断命令被服务端批准或成功执行。

`raw_message` 尽可能保留平台提供的原始输入，`command` 是用于监听的命令字符串。旧版分词型平台可能只能重组字符串，无法恢复所有空白和前导斜杠。

不提供游戏原生命令系统的原版桥接端暂不支持动态命令。各目标的构建、真实服与客户端验证状态见 Core 0.8.x 联合路线图。
