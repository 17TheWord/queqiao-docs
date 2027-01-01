# 🛰️ WebSocket 接口文档

## 📡 接口名称

**查询玩家接口（`get_player`）**

::: tip 版本支持

该接口自 Core <Badge type="warning" text="v0.7.1" vertical="middle" /> 起引入，
请将 `io.github.17theword.queqiao:core` 升级至 `0.7.1` 或更高版本。

鹊桥（QueQiao）插件本体所需的最低版本，请以其仓库的版本说明为准。

:::

---

## 🧭 字段描述

| 字段路径 | 类型 | 默认值 | 说明 |
|-----------|------|--------|------|
| `uuid` | `string` | `-` | 玩家 `UUID`（优先使用），可选，如果为空则使用 `nickname`。 |
| `nickname` | `string` | `-` | 玩家昵称，当 `uuid` 为空时使用。 |

> - `uuid` 与 `nickname` 至少传递一个；若都传递，则优先使用 `uuid`，`nickname` 不参与匹配。
>
> - `nickname` 会去除首尾空白后再匹配，纯空白字符串（如 `"   "`）视为未提供。
>
> - **只能查询在线玩家**：离线玩家一律返回 `404`，不能用该接口判断玩家是否注册过。

---

## 🧱 数据结构

### 🔹 消息格式

```json
{
    "api": "get_player",
    "data": {
        "uuid": null,
        "nickname": "17TheWord"
    },
    "echo": "1"
}
```

### 🔹 返回信息

- 正常返回

```json
{
    "code": 200,
    "api": "get_player",
    "post_type": "response",
    "status": "SUCCESS",
    "message": "success",
    "data": {
        "nickname": "17TheWord",
        "uuid": "00000000-0000-0000-0000-000000000000",
        "is_op": false,
        "world": "world",
        "address": "127.0.0.1",
        "health": 20.0,
        "max_health": 20.0,
        "experience_level": 0,
        "experience_progress": 0.0,
        "total_experience": 0,
        "walk_speed": 0.1,
        "x": 0.0,
        "y": 64.0,
        "z": 0.0
    },
    "echo": "1"
}
```

> - `data` 与事件推送中的 `player` 字段**结构完全一致**，客户端只需实现一种玩家模型。
> - Core 0.8.0 新增 `world`，与世界查询接口中的世界名对应。平台未提供的字段，例如部分平台的 `max_health` 或 `world`，为 `null`。
> - 快照是**弱一致**的：服务端读取的是玩家实体当前状态，而该接口运行在 WebSocket 读线程上，
>   各字段可能取自不同 tick。

---

- `uuid` 与 `nickname` 均未提供

```json
{
    "code": 400,
    "api": "get_player",
    "post_type": "response",
    "status": "FAILED",
    "message": "nickname 与 uuid 至少要提供一个",
    "data": null,
    "echo": "1"
}
```

---

- 玩家不在线

```json
{
    "code": 404,
    "api": "get_player",
    "post_type": "response",
    "status": "FAILED",
    "message": "Target player not found.",
    "data": null,
    "echo": "1"
}
```

> `404` 表示**请求合法但目标不存在**，与"接口名未注册"返回的 `404` 是同一状态码、
> 不同的 `message`，客户端应据 `message` 区分。
>
> 需要一次性拿到所有在线玩家时，请使用 [`get_player_list`](./get-player-list.md)，
> 它对每个玩家只返回 `nickname` 与 `uuid`。
