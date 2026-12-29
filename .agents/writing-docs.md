# Writing docs

`docs/` is for people who **use** the skills. Rules for looking after the repo stay in `.agents/`.

**Write it in Vietnamese only**, because Johnny reads it. Use short sentences and plain words, so that nobody has to open an English file to use a skill. File names, skill names, and commands stay as they are.

| Place | Answers | Organized by |
|---|---|---|
| `docs/guide/` | "I have this job. What do I do?" | Job, like [Lauren Tan's guide](https://github.com/cursor/plugins/tree/main/pstack/docs/guide) |
| `docs/skills/<skill>.md` | "What is this skill, and when do I use it?" | Topic, one page per skill, like [Matt Pocock's docs](https://github.com/mattpocock/skills/tree/main/docs) |

Use the same [topics as the README table](managing-skills.md). Keep the pages flat.

## Limits

These keep the docs small as the number of skills grows.

1. **Every skill in `trial` or `trusted` gets a page**, written when it enters `trial`, and a row in the [root catalog](../README.md#skills). Use `**Ai bắt đầu** · Bạn gọi.` for manual skills, `**Ai bắt đầu** · Bạn hoặc agent đều có thể gọi.` otherwise. The generated trial note owns status.
2. **Explain the skill on our page, even when the author has a good one.** Theirs is in English. Link to it at the end.
3. **Say each thing once.** The guide says when to use a skill and in what order, then links to the skill page. The skill page sums up what the skill does, and leaves the detailed steps in `SKILL.md`.

## A guide page

- **Habits first.** The page must be useful with no skill installed.
- **Then skills.** Prefer trusted skills. For any trial route give the no-skill alternative and link to [the live trial list](../README.md#skills) on that page. Do not explain the skill again.
- Give examples to copy, and not only about code.

## A skill page

Use these sections, from [Matt Pocock's template](https://github.com/mattpocock/skills/blob/main/.agents/writing-docs.md). The example and the limits are our additions. Leave out any of the last four when there is nothing real to say.

- **Nó làm gì:** its job, the main things it makes the agent do, and what makes it different from not using it.
- **Khi nào dùng:** who starts it, you or the agent. When to use another skill instead.
- **Ví dụ:** one request to copy, and what comes back.
- **Cần có sẵn:** what to install or set up first.
- **Lưu ý:** limits, costs, and anything it writes, sends, or downloads.
- **Câu hỏi thường gặp:** questions people really asked, not invented ones.
- **Dấu hiệu chạy đúng:** signs you can see without opening `SKILL.md`.

End with a link to the original.

## Keeping pages right

When a skill is changed, renamed, or removed, fix its page and everything in `docs/` that links to it in the same change.
