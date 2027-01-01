# 配置

- 插件端配置文件默认位于 `./plugins/QueQiao/config.yml`。
- 模组端配置文件默认位于 `./config/QueQiao/config.yml`。

以下为 Core 0.8.x 的配置。文件缺失或为空时生成默认配置。已有文件缺少的字段使用默认值，无法识别的字段会保留。修改后可使用 [`/queqiao reload`](../commands.md#重载)，解析或校验失败时保留原配置。重载会重启 WebSocket，请留意对接端重连。

::: tip
默认仅本机能连接。监听其他地址前请先设置 `access_token`，尤其是开启命令接口时。连接方式见[对接指南](../integration/connect.md)。
:::

```yaml
enable: true # WebSocket 消息接收与事件分发总开关

debug: false # 是否输出调试日志

server_name: "Server" # 服务器名称，当有多个服务器时，请使用不同的命名

access_token: "" # 用于连接时进行验证，无需填写 Bearer 前缀，留空则不进行验证

# 消息前缀
# 消息前面添加的前缀（不包含Title、ActionBar）
# 设置为空时，不会在消息前面添加前缀
# 支持符合MC消息组件的自定义 Json 前缀，例如 "{\"text\": \"[鹊桥]\", \"color\": \"green\", \"bold\": true}"
# 默认风格为 yellow
message_prefix: "[鹊桥]"

# 是否启用消息翻译功能
# 该功能可将成就、死亡事件中的翻译键（Key）及其参数（Args）转换为本地化文本。
# 启用步骤：
# 1. 在当前 config.yml 同级目录下手动创建 translate 文件夹。
# 2. 将对应的 JSON 语言文件（如 vanilla.json 或 模组翻译文件）放入 translate 文件夹中。
# 注意：该功能需要配合本地翻译库文件使用，否则将保持原始翻译键显示。
enable_translation: false

# WebSocket Server配置项
websocket_server:
  enable: true          # 是否启用
  host: "127.0.0.1"     # WebSocket Server 地址
  port: 8080            # WebSocket Server 端口

# WebSocket Client配置项
websocket_client:
  enable: false                 # 是否启用
  reconnect_interval: 5         # 重连间隔（秒）
  reconnect_max_times: 5        # 最大重连次数，0 禁用自动重连
  url_list:
    - "ws://127.0.0.1:8080/minecraft/ws"

# Rcon 客户端配置项
rcon:
  enable: false                # 是否启用
  host: "127.0.0.1"           # Rcon 服务器地址
  port: 25575                  # Rcon 端口
  password: ""                # Rcon 密码

command:
  enable: false # 是否允许通过 send_command 提交控制台命令

status:
  refresh_interval_seconds: 10 # 状态采集间隔，至少 5 秒

# 订阅事件配置项
subscribe_event:
  player_chat: true         # 玩家聊天事件监听
  player_death: true        # 玩家死亡事件监听
  player_join: true         # 玩家登录事件监听
  player_quit: true         # 玩家退出事件监听
  player_command: true      # 玩家命令事件监听
  player_advancement: true  # 玩家成就事件监听

# 忽略的命令列表
# 用小写命令名精确匹配，别名单独填写。例如 ["tp"] 不会过滤 /tpa
# l、login、register、reg 始终忽略
ignored_commands: []
```

`send_command` 仅在平台支持且配置开启时可用，成功表示已提交，不返回命令输出。需要输出请配置 [RCON](../api/v2/rcon-command.md)。
