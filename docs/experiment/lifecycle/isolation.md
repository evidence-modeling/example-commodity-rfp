# E5 · 隔离工作区与匿名交接

协调者在实验检出目录使用 Node 22 和本机 Docker。先确认可信的 `node:22-bookworm-slim` 已在本机；工具解析其实际镜像 ID，用该 ID 和 `--pull never` 创建容器，不下载镜像。每组、每轮使用新名称（1–63 位 ASCII 字母、数字、点、下划线或连字符，首位须为字母或数字）。例如：

```sh
scripts/triad-sandbox start work-17 "$input"
# 角色通过协调者接入标准输入；每次分派用同一个命令：
docker exec -i work-17 sh -eu
# 收齐本轮交付后：
scripts/triad-sandbox freeze work-17 "$input" "$archive"
scripts/triad-sandbox stop work-17
```

`INPUT_DIR` 必须是独立物理目录，不是仓库根或打包器的总输出目录。它包含 `spec.md`、`backend/src/main`、`frontend/src` 和 `.evidence/delivery/development/types/api.d.ts`，以及 change-A 的构建配置和静态资源；B 可带打包器的 `reference/`，C 可带 `scoped/{product,backend,frontend,acceptance}/` 的岗位材料；返工输入可带上一轮提交的五个交付文件。协调者核对本轮组别与材料，并从容器以外发放返工反馈；不得把私有评分输入、历史、凭证或其他组的材料混入任何准许的路径。

默认 shell 以非 root 用户进入 `/work`。各组有独立 Docker 临时卷，无宿主绑定或套接字、无外部网络、无特权能力、禁止提权，镜像层只读；`/tmp` 是独立临时空间。发放的规格、参考和构建配置只读；岗位可编辑源码并新增交付。四岗共享本组工作区和 UID，**不是四个彼此保密的账户**：岗位分发、只能写本岗交付和先后顺序由协调者执行。角色只能操作接入的 shell，不得拿到协调者的本机终端、Docker socket 或 Docker 凭证。

`freeze` 要求使用 `start` 时的同一份原始输入，并且 `OUTPUT_DIR` 不存在、在输入目录之外、其父目录已存在。两条路径的目录组件均不能是符号链接；macOS 若 `mktemp` 返回 `/var/...`，可先在临时目录内执行 `pwd -P` 得到物理路径。通过路径预检后，工具停止容器并验证原始输入和最终工作区。只允许在 `backend/src/main`、`frontend/src` 增删改源码，以及提交 `service.md`、`product.md`、`client.md`、`acceptance.md`、`verify.mjs`；五个文件均须存在。工具拒绝越界路径、软硬链接、归档中出现的特殊文件、非白名单文件、对只读输入的变更和明显的评分产物。它不会执行提交的代码或验收脚本。

归档目录保留完整工程树、共同规格和五个交付文件，去掉 `reference/`、`scoped/`，不加入容器名称、组别或测量元数据。这是**协调者收档**，不是盲评分输入：交付正文可能描述所用材料，不能直接发给评分器。仅代码的盲评分包应在另一受控目录生成。失败不输出归档；通过路径预检后若校验失败，容器保持停止，便于协调者检查。`stop` 只处理本工具创建的具名容器，删除容器和临时卷；不得通过重启旧容器开始下一轮。

## 已知边界与复验

- 这是依赖可信 Docker 守护进程、镜像和协调者的实验隔离。不要在交付期间从其他管理进程重启容器或写入卷，也不要让其他进程并发改动宿主输入或输出目录。工具校验最终快照，不记录读取历史或临时编辑；Docker 不归档 UNIX 套接字，所以套接字不会导出，也不能据归档证明其从未创建。
- 白名单检查路径和文件类型，不判断源码或文档的语义，不能识别改名或写进正文的私有内容。协调者仍须检查打包协议和输出用途。停机前保存在 `/tmp` 的材料不会收档；卷的磁盘占用取决于 Docker 本机配额，导入/导出限制为单文件 16 MiB、文件总量 32 MiB、最多 4096 个项目。
- 聚焦复验：`TRIAD_SANDBOX_DOCKER=1 node --test scripts/triad-sandbox.test.mjs`。不设变量时只运行宿主输入拒收检查，不创建容器。
