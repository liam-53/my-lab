# Scripts

日常自用的小脚本与效率工具（Node / Python / Shell / 自动化）。

## 新增脚本规范

1. 在本目录下新建 `YYYY-MM-DD-<name>/` 文件夹。
2. 复制 `../_templates/script-README.md` 为 `README.md`，写明前置依赖与一行运行命令。
3. 如涉及 API Key / Token，使用环境变量读取，仅提交 `.env.example`，切勿提交真实 `.env`。
4. 回到仓库根目录运行 `node update-index.mjs` 更新总目录索引。
