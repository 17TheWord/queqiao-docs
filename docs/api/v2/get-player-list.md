# 🛰️ WebSocket 接口文档

## 📡 接口名称

**在线玩家列表接口（`get_player_list`）**

::: tip 版本支持

该接口自 Core <Badge type="warning" text="v0.7.1" vertical="middle" /> 起引入，
请将 `io.github.17theword.queqiao:core` 升级至 `0.7.1` 或更高版本。

鹊桥（QueQiao）插件本体所需的最低版本，请以其仓库的版本说明为准。

:::

---

## 🧭 字段描述

该接口**无参数**。与 `get_status` 一致，请求中的 `data` 字段会被忽略——
发送 `"data": {}`、`"data": null` 或直接省略都可以。

---

## 🧱 数据结构

### 🔹 消息格式

```json
{
    "api": "get_player_list",
    "echo": "1"
}
```

### 🔹 返回信息

- 正常返回

```json
{
    "code": 200,
    "api": "get_player_list",
    "post_type": "response",
    "status": "SUCCESS",
    "message": "success",
    "data": [
        {
            "nickname": "17TheWord",
            "uuid": "00000000-0000-0000-0000-000000000000"
        },
        {
            "nickname": "Steve",
            "uuid": "11111111-1111-1111-1111-111111111111"
        }
    ],
    "echo": "1"
}
```

> - `data` 是**数组**，元素只含 `nickname` 与 `uuid`。
> - **不含** `address`、`is_op`、坐标、血量等字段：列表会把数据量乘以在线人数，
>   因此只返回识别玩家所需的最小信息。
>   需要某个玩家的完整信息时，请对其再调用 [`get_player`](./get-player.md)。
> - 只包含**在线**玩家，没有分页；在线人数受服务端槽位上限约束，整体体积很小。
> - 数组顺序由服务端决定，**不保证**稳定，请勿依赖顺序做增量对比。

---

- 没有在线玩家

```json
{
    "code": 200,
    "api": "get_player_list",
    "post_type": "response",
    "status": "SUCCESS",
    "message": "success",
    "data": [],
    "echo": "1"
}
```

> 空列表是正常结果，**不是** `404`，客户端不要把它当作错误处理。

---

## 🧩 常见用法

### 获取在线人数

```javascript
const online = response.data.length;
```

### 按昵称精确查找某个在线玩家

```javascript
const target = response.data.find(p => p.nickname === 'Steve');
if (!target) {
    // 不在线：需要区分"离线"与"昵称写错"时，无解——两者都表现为不在列表里
}
```

> 若要按昵称或 UUID 精确查询并拿到完整信息，直接用 `get_player`，
> 它能区分"玩家不在线"（`404`）与"参数缺失"（`400`）。
