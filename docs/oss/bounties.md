---
title: Paid OSS bounties
short: Bounties
icon: git
---

# Paid OSS bounties

Trang này được tạo tự động bởi workflow oss-scout (`scripts/find-bounties.mjs`) vào 2026-12-28. Script tìm các issue đang mở có nhãn bounty (ví dụ `💎 Bounty` của Algora, hoặc `[$250]` trong tiêu đề của Expensify), chưa ai nhận, cập nhật trong 120 ngày gần đây. Trước khi chấm điểm, script lọc độ tin cậy của repo để loại các repo "bounty farm" (repo lập ra chỉ để câu lượt attempt): chỉ giữ repo có từ 200★ trở lên, được tạo cách đây ít nhất 6 tháng, không phải fork hay repo đã archive, tên repo không chứa bounty/hunter/livefire/airdrop. Lịch sử đã trả thưởng được tra bằng số issue có nhãn `💰 Rewarded` của repo (cột Paid before; `0 ⚠` nghĩa là chưa thấy bằng chứng repo từng trả tiền). Issue có hơn 15 người attempt được tách sang mục Crowded, không xếp hạng. Điểm 0-100: tiền thưởng (tối đa 25, thang log, trần $1000), mức cạnh tranh theo số người đã /attempt hoặc mở PR (tối đa 30), độ tin cậy của repo (tối đa 25: số sao và lịch sử trả thưởng), độ mới (tối đa 10), độ phù hợp với QA automation (tối đa 10: ngôn ngữ TypeScript/JavaScript/Go/Python và từ khóa test, Playwright, e2e, CI, flaky, lint, cli), trừ điểm nếu chưa rõ số tiền, mô tả quá dài hoặc chưa rõ quy định AI. Issue đã được trả thưởng và repo cấm nội dung do AI tạo ra đã bị loại.

> Lưu ý: bounty rất cạnh tranh, số tiền và số lượt attempt có thể đã đổi từ lúc tạo trang. Hãy đọc kỹ CONTRIBUTING và luật của repo trước khi làm, luôn khai báo (disclose) khi có AI hỗ trợ, và đừng spam `/attempt`. Bộ lọc chỉ giảm rủi ro, không thay thế việc tự kiểm tra repo và người ra bounty. Mục AI: `disclose` nghĩa là repo yêu cầu khai báo, `unknown` nghĩa là chưa tìm thấy quy định rõ ràng. Mục Paid before: `Upwork` nghĩa là repo trả qua Upwork (không có nhãn để đếm), `?` nghĩa là chưa tra được.

## Top 20

| Score | $ | Issue | Title | Attempts | ★ stars | Paid before | Lang | AI | Updated |
|---:|---:|---|---|---:|---:|---:|---|---|---|
| 60 | $300 | [go-gitea/gitea#4898](https://github.com/go-gitea/gitea/issues/4898) | Add inline comments on commits | 10 | 60k | 5 | Go | disclose | 2026-12-01 |
| 43 | ? | [FreezingMoon/AncientBeast#994](https://github.com/FreezingMoon/AncientBeast/issues/994) | player coded cursor sprites \[bounty: 20 XTR\] | 0 | 1.9k | 0 ⚠ | TypeScript | unknown | 2026-11-29 |
| 39 | ? | [Ikalus1988/MisakaNet#7100](https://github.com/Ikalus1988/MisakaNet/issues/7100) | \[Bounty\]\[$0\]\[content\] 补齐 lesson 缺失的标准结构段（91 篇缺 Problem / Root Cause / Fix / Verification） | 0 | 549 | 0 ⚠ | Python | unknown | 2026-12-27 |
| 38 | ? | [fyne-io/fyne#142](https://github.com/fyne-io/fyne/issues/142) | Add drag and drop support | 0 | 29k | 0 ⚠ | Go | unknown | 2026-11-01 |
| 36 | ? | [Ikalus1988/MisakaNet#4874](https://github.com/Ikalus1988/MisakaNet/issues/4874) | \[Bounty\]\[$0\]\[corpus\] 48 篇 draft：每篇给一个 promote/retire 的判据 | 1 | 549 | 0 ⚠ | Python | unknown | 2026-12-09 |
| 36 | ? | [Ikalus1988/MisakaNet#4876](https://github.com/Ikalus1988/MisakaNet/issues/4876) | \[Bounty\]\[$0\]\[corpus\] devops 20 篇缺 verify：补一条可执行的确认，或标记失效 | 1 | 549 | 0 ⚠ | Python | unknown | 2026-12-09 |
| 34 | ? | [ajv-validator/ajv#1745](https://github.com/ajv-validator/ajv/issues/1745) | Support $dynamicAnchor and $recursiveAnchor in any schema location (not only root) | 1 | 15k | 0 ⚠ | TypeScript | unknown | 2026-12-10 |
| 34 | ? | [stashapp/stash#13](https://github.com/stashapp/stash/issues/13) | Scene upload from UI | 1 | 14k | 0 ⚠ | Go | unknown | 2026-12-04 |
| 33 | ? | [shanalikhan/code-settings-sync#396](https://github.com/shanalikhan/code-settings-sync/issues/396) | Upload/Download Conflicts | 1 | 4.1k | 0 ⚠ | TypeScript | unknown | 2026-12-05 |
| 27 | ? | [FreezingMoon/AncientBeast#2246](https://github.com/FreezingMoon/AncientBeast/issues/2246) | cursor state to showcase active unit better \[bounty: 6 XTR\] | 3 | 1.9k | 0 ⚠ | TypeScript | unknown | 2026-11-15 |
| 26 | ? | [shanalikhan/code-settings-sync#413](https://github.com/shanalikhan/code-settings-sync/issues/413) | Suggestion: Allow upload to repository | 2 | 4.1k | 0 ⚠ | TypeScript | unknown | 2026-12-26 |
| 22 | ? | [FreezingMoon/AncientBeast#2704](https://github.com/FreezingMoon/AncientBeast/issues/2704) | Undo Move mechanic \[bounty: 222 XTR\] | 4 | 1.9k | 0 ⚠ | TypeScript | unknown | 2026-12-13 |
| 20 | ? | [FreezingMoon/AncientBeast#2537](https://github.com/FreezingMoon/AncientBeast/issues/2537) | indicate selected ability when targeting \[bounty: 14 XTR\] | 4 | 1.9k | 0 ⚠ | TypeScript | unknown | 2026-11-24 |
| 19 | ? | [shanalikhan/code-settings-sync#143](https://github.com/shanalikhan/code-settings-sync/issues/143) | Considering disabled extensions | 5 | 4.1k | 0 ⚠ | TypeScript | unknown | 2026-12-28 |
| 18 | ? | [shanalikhan/code-settings-sync#508](https://github.com/shanalikhan/code-settings-sync/issues/508) | Compare Local & Gist Settings \| Show & upload only changes  | 4 | 4.1k | 0 ⚠ | TypeScript | unknown | 2026-12-26 |

## Crowded (>15 attempts)

Quá đông người, không xếp hạng (hiện 6 issue, chỉ liệt kê 6 issue tiền cao nhất).

| $ | Issue | Attempts |
|---:|---|---:|
| $250 | [onyx-dot-app/onyx#2281](https://github.com/onyx-dot-app/onyx/issues/2281) | 50 |
| $50 | [arakoodev/EdgeChains#290](https://github.com/arakoodev/EdgeChains/issues/290) | 65 |
| $30 | [arakoodev/EdgeChains#273](https://github.com/arakoodev/EdgeChains/issues/273) | 64 |
| $25 | [arakoodev/EdgeChains#279](https://github.com/arakoodev/EdgeChains/issues/279) | 43 |
| $20 | [highlight/highlight#8032](https://github.com/highlight/highlight/issues/8032) | 63 |
| $15 | [flydelabs/flyde#112](https://github.com/flydelabs/flyde/issues/112) | 51 |

## Top 10 chi tiết

<details>
<summary><b>60</b> · $300 · go-gitea/gitea#4898: Add inline comments on commits</summary>

[Mở issue trên GitHub](https://github.com/go-gitea/gitea/issues/4898)

```text
Add comments on commits (not only in PR), I would love to have this feature :smiley: 

Reference: https://github.com/go-gitea/gitea/issues/124, https://github.com/go-gitea/gitea/issues/124#issuecomment-419289878

Thanks to gitea's team and contributors :heart: 

----

Update: there were some attempts but they failed to make attachment management right. Pay more attention to:

*  Gitea binds the attachments to repo issue/comment/release. If no binding, then the attachment will be deleted. For example: `DeleteOrphanedAttachments`
* `checkStorage(&checkStorageOptions{Attachments: true})` deletes
```

</details>

<details>
<summary><b>43</b> · ? · FreezingMoon/AncientBeast#994: player coded cursor sprites \[bounty: 20 XTR\]</summary>

[Mở issue trên GitHub](https://github.com/FreezingMoon/AncientBeast/issues/994)

```text
The `interface/cursor.png` should be color coded for each player, at least the circle part.
```

</details>

<details>
<summary><b>39</b> · ? · Ikalus1988/MisakaNet#7100: \[Bounty\]\[$0\]\[content\] 补齐 lesson 缺失的标准结构段（91 篇缺 Problem / Root Cause / Fix / Verification）</summary>

[Mở issue trên GitHub](https://github.com/Ikalus1988/MisakaNet/issues/7100)

```text
> **Payment:** 本项目**不付钱**。`zero-bounty` / `$0` 只有信用回报：merge credit、贡献者图、Hall of Fame。真正的赏金只存在于有人用 Opire 的 `/reward <amount>` 资助的 issue 上。见 `JOIN.md`「Bounties & payment」。

## 背景

站点有 1,334 篇 published lesson。标准结构是 `## Problem` → `## Root Cause` → `## Fix` / `## Solution` → `## Verification`（模板见 `lessons/TEMPLATE.md`）。但 **91 篇至少缺一段**：缺 Root Cause 52、缺 Fix/Solution 50、缺 Problem 37、缺 Verification 10（其中 65 篇同时缺 frontmatter `verify` 字段）。缺结构 = 读者/搜索引擎都拿不到完整信息；这也是 Google「已抓取-尚未编入索引」倾向的偏薄页来源之一。

> 与 #7099 的区别：那个按“正文太短（<600 字符）”筛；这个按“缺标准章节”筛，两批有重叠但判据不同。

## 怎么补（重要：只写真内容）

- 用 **`lessons/TEMPLATE.md` 的标准
```

</details>

<details>
<summary><b>38</b> · ? · fyne-io/fyne#142: Add drag and drop support</summary>

[Mở issue trên GitHub](https://github.com/fyne-io/fyne/issues/142)

```text
Add the events for these gestures.

Explore further what's required to integrate with system DnD
```

</details>

<details>
<summary><b>36</b> · ? · Ikalus1988/MisakaNet#4874: \[Bounty\]\[$0\]\[corpus\] 48 篇 draft：每篇给一个 promote/retire 的判据</summary>

[Mở issue trên GitHub](https://github.com/Ikalus1988/MisakaNet/issues/4874)

```text
## 背景

`lessons/` 有 48 篇 `status: draft` 的课程——它们既不进评分，也没有明确的下场。这是语料里唯一一处"写着待办、却没有判据"的堆积。

## 范围（修订 2026-11-14：只收**今天可验证**的 15 篇）

原来的范围是 48 篇。机械分档后发现那是错的范围——**63% 的 draft 根本没法在没有特定环境的机器上验证**：

| 档 | 篇数 | 为什么不能放在同一个赏金里 |
|---|---|---|
| **A 今天可验证** | **15** | 本单的正式范围（见下） |
| B 硬件/浏览器环境 | 19 | 需要 FANUC 控制器、Karel 工具链、Playwright 浏览器 |
| B 仅 Windows | 8 | 需要 Windows/PowerShell 5.1 现场 |
| B 未执行声明（E0 自述） | 2 | 提交者从未捕获输出，谁都验不了 |
| D 方法论 | 2 | 没有"故障主张"，命令无法证伪它 |

B 组另外开了一条跟踪 issue（不是赏金）：`#4889`。把 B 组塞进本单只会制造"看起来有人接、实际没人能验"的假进度。

### A 组（15 篇，本单全部范围）

- `lessons/contrib/compatibility-gate-rejection-is-v
```

</details>

<details>
<summary><b>36</b> · ? · Ikalus1988/MisakaNet#4876: \[Bounty\]\[$0\]\[corpus\] devops 20 篇缺 verify：补一条可执行的确认，或标记失效</summary>

[Mở issue trên GitHub](https://github.com/Ikalus1988/MisakaNet/issues/4876)

```text
## 背景

359 篇已发布课程**没有 `verify` 字段**——也就是"没人写过怎么确认这条经验成立"。语料的证据分级（`evidence_level`）因此有一半是自述。本任务从最大的一批开始：`domain: devops` 里 126 篇缺 `verify`，先取**创建时间最早的 20 篇**（越老越可能已经失效）。

## 范围（20 篇）

- `lessons/contrib/api-rate-limit-handling.md`
- `lessons/contrib/gfw-tls-sni-blocking-tool-layer-ineffective.md`
- `lessons/contrib/lesson-10-microservices-latency-math.md`
- `lessons/contrib/lesson-11-github-commit-signing.md`
- `lessons/contrib/lesson-13-aws-lambda-microvms.md`
- `lessons/contrib/lesson-14-api-pagination-design.md`
- `lessons/contrib/lesson-15-cloudflare-workflows-durable.md`
- `lessons/contrib
```

</details>

<details>
<summary><b>34</b> · ? · ajv-validator/ajv#1745: Support $dynamicAnchor and $recursiveAnchor in any schema location (not only root)</summary>

[Mở issue trên GitHub](https://github.com/ajv-validator/ajv/issues/1745)

```text
**What version of Ajv are you using? Does the issue happen if you use the latest version?**
8.6.2, which should be the latest

**Ajv options object**

See https://github.com/OAI/OpenAPI-Specification/pull/2489 for a discussion on the options.

**JSON Schema**

The OpenAPI 3.1 schema defined here: https://github.com/OAI/OpenAPI-Specification/blob/main/schemas/v3.1/schema.json

I'm not proficient enough to make this a minimal reproduction example.

**Sample data**

the OpenApi v3.1 webhook example here: https://github.com/OAI/OpenAPI-Specification/blob/main/examples/v3.1/webhook-example.json

**
```

</details>

<details>
<summary><b>34</b> · ? · stashapp/stash#13: Scene upload from UI</summary>

[Mở issue trên GitHub](https://github.com/stashapp/stash/issues/13)

```text
https://github.com/stashapp/StashServer/issues/45
```

</details>

<details>
<summary><b>33</b> · ? · shanalikhan/code-settings-sync#396: Upload/Download Conflicts</summary>

[Mở issue trên GitHub](https://github.com/shanalikhan/code-settings-sync/issues/396)

```text
[<img alt="Issuehunt badges" src="https://img.shields.io/badge/IssueHunt-%2480%20Funded-%2300A156.svg" />](https://oss.issuehunt.io/r/shanalikhan/code-settings-sync/issues/396)

First of all: Thank you! You've developed a really awesome, must-have tool!

Now, straight to my problem.
I want to keep settings synced between 2 PCs, but I'm always getting "conflicts" when downloading because the extension thinks my local settings have diverged from the gist (when IMO that's not the case, of course).

I keep getting errors like this:
> Failed to save 'settings.json': The content on disk is newer. Cl
```

</details>

<details>
<summary><b>27</b> · ? · FreezingMoon/AncientBeast#2246: cursor state to showcase active unit better \[bounty: 6 XTR\]</summary>

[Mở issue trên GitHub](https://github.com/FreezingMoon/AncientBeast/issues/2246)

```text
When hovering active unit, the cursor should turn into a ["progress" type of pointer ](https://www.w3schools.com/cssref/tryit.php?filename=trycss_cursor) if there's no ability selected or unit is not a viable target anyway.
```

</details>

