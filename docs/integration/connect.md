# 对接指南

## WebSocket

- 正向连接时，鹊桥开启 `websocket_server`，由对接端发起连接。配置示例见[快速开始](../deploy/README.md)。
- 反向连接时，开启 `websocket_client.enable`，在 `websocket_client.url_list` 填写对接端的 WebSocket 地址。只用反向连接时可关闭 `websocket_server.enable`。

## Header

以正向连接为例，在握手时设置请求头：

```json
{
  "x-self-name": "Server",
  "x-client-origin": "custom-integration",
  "Authorization": "Bearer <access_token>"
}
```

- `x-self-name` 必填，按 UTF-8 做 URL 编码，解码后须与 [server_name](../config/README.md) 一致。
- `x-client-origin` 建议填写对接端名称。正向连接会拒绝来源为 `minecraft` 的连接，防止鹊桥连到自己。
- `access_token` 留空时省略 `Authorization`，否则将示例中的 `<access_token>` 替换为配置值。无法设置 Header 时，正向连接也可使用同名 URL 参数，注意编码及代理日志中可能留下的令牌。

反向连接由鹊桥携带上述请求头，来源为 `minecraft`。对接端如需鉴权，请在同意 WebSocket 升级前完成校验。升级后才做的业务鉴权，Core 无法判断结果。

## API 与事件

发送 [API 请求](../api/v2/README.md)时可用 `echo` 关联响应。服务端会主动推送[事件](../events/v2/README.md)，请根据 `post_type` 区分 `response`、`message` 和 `notice`。

Core 0.8.3 开发版还会尝试发送[能力通知](../events/v2/notice/server-capabilities.md)。对接端无需等待通知即可调用 API。
