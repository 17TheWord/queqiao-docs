export default [
    {
        text: '总览',
        link: '/api/v2/',
    },
    {
        text: 'API 列表',
        children: [
            { text: '广播消息', link: '/api/v2/broadcast.md' },
            { text: '私聊消息', link: '/api/v2/private-message.md' },
            { text: '标题 & 子标题', link: '/api/v2/title.md' },
            { text: '动画栏', link: '/api/v2/action-bar.md' },
            { text: 'Rcon 命令', link: '/api/v2/rcon-command.md' },
            { text: '服务器状态', link: '/api/v2/get-status.md' },
            { text: '动态命令', link: '/api/v2/dynamic-command.md' },
        ],
    },
]
