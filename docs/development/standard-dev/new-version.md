# 新增版本模块

以旧线已有的 `forge-1.21` 为例，新增其他版本时请替换对应的版本号。

1. 参照相邻版本在 `forge` 下创建目标目录，准备 `gradlew` 和 `gradlew.bat`。
2. 在 `forge/origin/gradle.properties` 的版本条件中增加对应分支，按目标版本配置 Java、Minecraft 和 Forge。下面是 Forge 依赖部分的示例：

    ```properties
    # ELSE IF forge-1.21
    #minecraft_version=1.21
    #forge_version=51.0.17
    #forge_version_range=[51,)
    #minecraft_version_range=[1.21,1.22)
    # END IF
    ```

3. 在仓库根目录执行[初始化脚本](./README.md#本地构建)，检查生成的 `forge/forge-1.21/gradle.properties`。
4. 在 IDEA 中将 `forge/forge-1.21/build.gradle` 加载为 Gradle 项目。遇到版本间的 API 差异，在 `forge/origin` 中添加相应的条件分支后重新生成。
