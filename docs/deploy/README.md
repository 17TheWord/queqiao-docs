# 快速开始

1. 前往 [Modrinth](https://modrinth.com/plugin/queqiao)、[CurseForge](https://www.curseforge.com/minecraft/mc-mods/queqiao) 或 [Releases](https://github.com/17TheWord/QueQiao/releases)，按服务端类型和版本下载鹊桥。
2. 插件放入 `plugins`，模组放入 `mods`，按下载页说明安装前置依赖。首次启动生成 [config.yml](../config/README.md)，原版端请看[独立程序](./vanilla.md)。
3. 以对接端和服务端在同一台机器为例，确认以下配置后启动服务端。已在运行时可使用 [重载命令](../commands.md#重载)。

    ```yaml
    enable: true
    server_name: "Server"
    websocket_server:
      enable: true
      host: "127.0.0.1"
      port: 8080
    ```

4. 等待 WebSocket Server 开启，用 ApiFox 或[对接项目](../integration/README.md#对接项目)连接 `ws://127.0.0.1:8080`，按[对接指南](../integration/connect.md#header)填写请求头。
5. 加入游戏，发送一条聊天消息，查看对接端收到的 [PlayerChatEvent](../events/v2/message/player-chat-event.md)。再试试向游戏内[广播消息](../api/v2/broadcast.md)。

需要让鹊桥主动连接对接端时，请使用[反向 WebSocket](../integration/connect.md)。
