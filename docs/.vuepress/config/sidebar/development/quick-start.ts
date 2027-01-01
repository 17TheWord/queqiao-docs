export default [
    {
        text: '快速开发',
        link: '/development/quick-start/',
    },
    {
        text: '初始化',
        link: '/development/quick-start/init',
    },
    {
        text: '主类编写',
        link: '/development/quick-start/main-class',
    },
    {
        text: '事件监听',
        link: '/development/quick-start/event-listener',
    },
    {
        text: 'utils',
        collapsible: true,
        children: [
            { text: '工具包', link: '/development/quick-start/utils/tool' },
        ]
    },
    {
        text: 'handle',
        collapsible: true,
        children: [
            { text: '平台上下文', link: '/development/quick-start/handle/api' },
            { text: '命令执行上下文', link: '/development/quick-start/handle/command-return' },
        ]
    },
    {
        text: '命令',
        link: '/development/quick-start/commands',
    }
]