# 初始化

## 引入 Core

在插件或模组的 `build.gradle.kts` 中添加依赖。以下以 0.8.1 为例，其他版本见 [Releases](https://github.com/17TheWord/queqiao-core/releases)。

```kotlin
repositories {
    mavenCentral()
}

dependencies {
    implementation("io.github.17theword.queqiao:core:0.8.1")
}
```

旧版 `com.github.theword.queqiao:queqiao-tool` 使用 [GitHub Packages](https://docs.github.com/zh/packages)，迁移后请同步更新包名和[接入方式](./README.md)。

## 构建与测试

构建 Core 可使用 JDK 21，编译目标为 Java 8。Windows 下将 `./gradlew` 换为 `.\gradlew.bat`。

```bash
git clone -b dev https://github.com/17TheWord/queqiao-core.git
cd queqiao-core
./gradlew test
./gradlew build
```

## 本体使用候选版本

如果本体根目录的 `tool_version.txt` 为 `<版本>-candidate-<提交 SHA>`，请先用对应提交在本地构建 Core。例如将两个仓库放在同一目录，在刚克隆的 `queqiao-core` 下执行：

```bash
version=$(tr -d '\r\n' < ../QueQiao/tool_version.txt)
git switch --detach "${version##*-candidate-}"
./gradlew publishToMavenLocal -PprojectVersion="$version" -PsigningRequired=false
```

Windows PowerShell 下可在同一目录执行：

```powershell
$version = (Get-Content ..\QueQiao\tool_version.txt -Raw).Trim()
git switch --detach ($version -split '-candidate-')[-1]
.\gradlew.bat publishToMavenLocal "-PprojectVersion=$version" -PsigningRequired=false
```

在本体对应模块的仓库配置中确认已启用 `mavenLocal()`，再按[本地构建](../standard-dev/README.md)生成并构建目标版本。候选版本号要保留完整后缀。
