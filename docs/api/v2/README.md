# 🌐 Protocol V2 接口文档

当前 **V2 协议版本** 适用于 `v0.2.11` 及以上版本的鹊桥服务端插件/Mod。

> ✨ 提示  
>
> 1. V2 版本弃用了手动解析 JSON 为 Minecraft 消息组件的功能。  
> 2. 使用服务端 API 直接将 `JsonElement` 转换为 Minecraft 消息组件。  
> 3. 消息组件格式请参考 [`Minecraft 文本组件`](https://zh.minecraft.wiki/w/%E6%96%87%E6%9C%AC%E7%BB%84%E4%BB%B6)。

---

## 📝 Websocket Json 请求说明

```json
{
  "api": "接口名称，例如：'broadcast'",
  "data": {
    "参数名": "参数值",
    "参数名2": "参数值"
  },
  "echo": "'回声', 如果指定了 echo 字段, 那么响应包也会同时包含一个 echo 字段, 它们会有相同的值"
}
```

## 响应

`api` 指定接口，`data` 按接口填写。`echo` 为可选字符串，对接端可用它关联 `post_type` 为 `response` 的响应。以[广播消息](./broadcast.md)为例，`send_msg` 是 `broadcast` 的别名。

Core 0.8.x 中无效 JSON 或缺少接口名返回 `400`，未注册的 API 返回 `404`。各平台可用接口有所不同，详见[能力通知](../../events/v2/notice/server-capabilities.md)（Core 0.8.3 开发中）。

## Core 默认接口

- 消息发送：[广播](./broadcast.md)、[私聊](./private-message.md)、[标题](./title.md)、[动画栏](./action-bar.md)。
- 状态与查询：[`get_status`](./get-status.md)、[`get_player`](./get-player.md)、[`get_player_list`](./get-player-list.md)、`get_world`、`get_world_list`。
- 命令：[`send_command`](../../config/README.md)（默认关闭）、[`send_rcon_command`](./rcon-command.md)、[动态命令注册与注销](./dynamic-command.md)。
