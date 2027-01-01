# 命令

## 帮助

- 获取该插件/模组的帮助

```shell
/queqiao help
```

权限节点：`queqiao.help`

## 重载

- 重新加载 `config.yml` 配置文件，重启 `websocket`

```shell
/queqiao reload
```

权限节点：`queqiao.reload`

## Client

- 将处于关闭状态的 `Websocket Client` 重新连接
- 可选参数：
  - `all`：强制重新连接所有 `Websocket Client`

```shell
/queqiao client reconnect [all]
```

权限节点：`queqiao.client.reconnect`

## Server

查看 WebSocket Server 的监听地址和连接情况。

```shell
/queqiao server info
```

## 特殊说明

模组端需要权限时通常检查 OP 等级 `2`，各端还会保留原有的根命令权限。

## 动态命令

对接端可在支持的平台上向 `/queqiao` 添加子命令。详见[动态命令注册与注销](./api/v2/dynamic-command.md)。
