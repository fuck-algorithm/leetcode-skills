# B03-C004 全量缓存与索引维护

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：全量缓存与索引维护的现有脚本与维护约定
> 迁移来源：[旧参考导航](../../references/07-leetcode-data-source.md) 全量预抓取与索引生成。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

## 全量预抓取与索引生成

全量题库（~4280 道）**不放进 git 仓库**：plugin marketplace 安装需要浅克隆整个仓库，几万行题目 JSON 会让慢网络机器克隆超时。题库改为发布在 GitHub Release，运行时按需下载到 `~/.cache/leetcode-skills/problems`。

**维护题库（仅题库更新时）：**

```bash
# 1. 抓取全量题库到用户缓存，并更新插件内的紧凑索引
python3 ${CLAUDE_SKILL_DIR}/scripts/build-problem-cache.py

# 2. 打包为确定性 Release 资产，并更新 cache-manifest.json
python3 ${CLAUDE_SKILL_DIR}/scripts/pack-problem-cache.py \
  --out /tmp/leetcode-problems-v1.tar.gz

# 3. 上传资产（版本不变时上传覆盖，版本变化时换 tag 并同步清单）
gh release create problem-cache-v1 /tmp/leetcode-problems-v1.tar.gz

# 4. 同步到同名分支，jsDelivr 镜像从这里取文件
git worktree add -B problem-cache-v1 /tmp/cache-branch HEAD
cp /tmp/leetcode-problems-v1.tar.gz /tmp/cache-branch/
git -C /tmp/cache-branch add -A
git -C /tmp/cache-branch commit -m "chore(cache): update problem cache archive"
git -C /tmp/cache-branch push origin problem-cache-v1
```

**项目骨架生成**：拿到题目信息后，使用脚手架脚本生成项目，不要手工复制 `templates/`：

```bash
node "${CLAUDE_SKILL_DIR}/scripts/scaffold-project.mjs" \
  --out ./leetcode-{题号}-{slug}-visualization \
  --number {题号} --title "{中文标题}" --slug {slug} \
  --description-file /tmp/leetcode-{slug}-problem.json \
  --repo "$(git remote get-url origin)"
```

**索引文件结构** (`index.json`)：
```json
{
  "byNumber": {
    "1": "two-sum",
    "2": "add-two-numbers",
    ...
  }
}
```

索引只用于题号 → slug 解析。标题、难度、描述、约束都在题目文件（Release 缓存）里，避免把元信息重复存两份。

**重新生成索引**（如有新题）：
```bash
python3 ${CLAUDE_SKILL_DIR}/scripts/build-problem-cache.py
```
