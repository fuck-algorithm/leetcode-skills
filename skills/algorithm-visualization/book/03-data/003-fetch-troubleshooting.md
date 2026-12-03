# B03-C003 数据抓取故障与注意事项

[返回分卷目录](README.md) · [全书目录](../README.md)

> 状态：ready（已有执行基线）；适用范围：数据抓取故障与注意事项的现有脚本与维护约定
> 迁移来源：[旧参考导航](../../references/07-leetcode-data-source.md) 常见问题与解决 / 注意事项。原有编号保留用于追溯；本章内未限定的 § 编号按旧参考导航定位，不是全书章号。

## 常见问题与解决

### 403 Forbidden

**原因：** 缺少 User-Agent 或被识别为爬虫

**解决：**
```python
headers = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
    "Referer": f"https://leetcode.cn/problems/{slug}/",
}
```

### 返回英文描述而非中文

**原因：** 使用了 leetcode.com 而非 leetcode.cn，或查询了 `content` 而非 `translatedContent`

**解决：**
- 确保使用 `leetcode.cn/graphql/`
- 优先使用 `translatedContent` 字段

### titleCn 字段不存在

**原因：** leetcode.cn 的 GraphQL schema 与 leetcode.com 不同

**解决：** 从 HTML 页面标题抓取中文标题：
```python
import urllib.request
import re

url = f"https://leetcode.cn/problems/{slug}/description/"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
html = urllib.request.urlopen(req).read().decode("utf-8")
match = re.search(r"<title[^>]*>(.*?)</title>", html)
# 格式: "1. 两数之和 - 力扣（LeetCode）"
```

## 注意事项

- 优先使用中文站 (leetcode.cn) 获取翻译内容
- 题目描述中的 HTML 标签需要清理为纯文本
- 约束条件通常在描述底部，以 "提示:" 开头
- 获取失败时明确告知用户原因，并提供手动输入选项
