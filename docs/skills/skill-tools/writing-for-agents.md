# writing-for-agents

## Nó làm gì

Dạy agent cách **viết tài liệu cho agent khác đọc**, như skill, `AGENTS.md` hay `CLAUDE.md`, sao cho lần nào agent đọc cũng làm theo cùng một cách. Các ý chính:

- mỗi bước phải nói rõ thế nào là xong
- nói điều cần làm, thay vì chỉ cấm
- mỗi ý chỉ nằm ở một chỗ
- bỏ câu nào mà không có nó agent vẫn làm đúng
- phần ít khi cần thì để ở file riêng, kèm lời chỉ khi nào phải mở

## Khi nào dùng

Agent tự dùng khi viết hoặc sửa những file đó. Bạn cũng có thể gõ `/writing-for-agents`. Bài viết cho người đọc thì dùng [unslop](../documents/unslop.md).

## Ví dụ

```text
/writing-for-agents Rút gọn file AGENTS.md của dự án này. Nó dài quá nên agent hay bỏ sót luật.
```

Bạn nhận được bản ngắn hơn, kèm lý do bỏ hoặc chuyển từng phần.

Bản gốc: [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/productivity/writing-for-agents/SKILL.md).
