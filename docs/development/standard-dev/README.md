# 标准开发流程

该方案适合想要克隆鹊桥本体源码进行版本新增的用户。已有插件或模组要接入 Core，请看[快速开发流程](../quick-start/README.md)。

## 准备

按目标版本选择分支。以下以 Fabric 为例，其他模块的 Java 版本请查看对应 `origin/gradle.properties`。

| 分支 | 目标示例 | JDK |
| --- | --- | --- |
| `dev`（旧线） | `fabric/fabric-1.21.11` | 21 |
| `26-dev`（26 线） | `fabric/fabric-26.3` | 25 |

```bash
git clone -b dev https://github.com/17TheWord/QueQiao.git
cd QueQiao
```

开发 26 线时将 `-b dev` 换为 `-b 26-dev`。当前两条开发线的 `tool_version.txt` 均指定 Core 0.8.3 候选版本，构建前请先[准备对应的 Core 依赖](../quick-start/init.md#本体使用候选版本)。

## 本地构建

`fabric/origin`、`forge/origin` 等目录存放各端源码。刚克隆时版本目录中的 Gradle Wrapper 尚不完整，请先在本体根目录执行初始化脚本。脚本会调用 [ModMultiVersionTool](https://github.com/kitUIN/ModMultiVersionTool)，生成源码、构建文件和 Wrapper。

Linux / macOS：

```bash
bash init.sh
cd fabric/fabric-1.21.11
bash gradlew build
```

Windows PowerShell：

```powershell
.\init.ps1
Set-Location fabric/fabric-1.21.11
.\gradlew.bat build
```

构建 26 线时将版本目录换成 `fabric/fabric-26.3`。以上产物输出到仓库根目录下的 `QueQiao-jar/<版本>/`，版本号取自 `version.txt`。

## 修改源码

使用 IDEA 打开项目，安装 [ModMultiVersion](https://plugins.jetbrains.com/plugin/24872-modmultiversion/versions/stable/680615) 方便切换版本。修改对应的 `origin` 后，回到仓库根目录重新运行初始化脚本，再刷新目标 Gradle 项目。直接修改生成目录的代码会在下次生成时被覆盖。

以下章节以旧线 Forge 为例，介绍如何[新增版本模块](./new-version.md)、接入[主类](./main-class.md)和[平台上下文](./handle/api.md)。
