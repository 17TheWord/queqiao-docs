# 🛰️ WebSocket 接口文档

## 📡 接口名称

**远程控制命令接口（`send_rcon_command`）**

先在目标服务端开启 RCON，再在 [config.yml](../../config/README.md) 中启用 `rcon.enable`，填写对应的地址、端口和密码。Core 使用 `org.glavo:rcon-java:3.0` 连接服务端，对接端可直接通过 WebSocket 下发命令并获取输出。

`rcon.host` 支持主机名、域名、IPv4 和 IPv6。默认使用 `127.0.0.1`，避免 `localhost` 优先解析到 `::1` 时连不上只监听 IPv4 的服务端。

---

## 🧭 字段描述

| 字段路径 | 类型 | 默认值 | 说明 |
|-----------|------|--------|------|
| `command` | `string` | - | 要执行的 RCON 命令字符串。 |

---

## 🧱 数据结构

### 🔹 消息格式

```json
{
    "api": "send_rcon_command",
    "data": {
        "command": "list"
    },
    "echo": "1"
}
```

### 🔹 返回信息

```json
{
    "code": 200,
    "api": "send_rcon_command",
    "post_type": "response",
    "status": "SUCCESS",
    "message": "success",
    "data": "There are 0 of a max of 20 players online: ",
    "echo": "1"
}
```

Core 0.8.x 中命令为空或无效返回 `400`，RCON 未启用或未连接返回 `503`，下发后执行失败返回 `500`。
