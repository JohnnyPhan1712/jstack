# maintain-verification-skill

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Kiểm tra xem hướng dẫn thử app do [create-verification-skill](create-verification-skill.md) tạo ra **còn đúng với app thật không**. Agent đọc code của từng tính năng, mở app và thử từng tính năng ít nhất một lần, rồi báo một trong ba kết quả:

- **clean**: vẫn đúng hết, không sửa gì
- **changed**: có chỗ cũ, đã sửa hướng dẫn và gom vào một pull request
- **blocked**: chưa kiểm tra xong được, kèm lý do

## Khi nào dùng

Bạn gõ `/maintain-verification-skill` sau một đợt thay đổi lớn, hoặc khi agent thử app mà cứ vấp.

## Ví dụ

```text
/maintain-verification-skill
```

Bạn nhận được danh sách tính năng đã thử, chỗ nào trong hướng dẫn bị cũ, và lỗi thật của app nếu có.

## Cần có sẵn

Dự án đã có skill `verify-<tên app>`.

## Lưu ý

- Nó chỉ sửa hướng dẫn, không sửa app. Thấy app hỏng thì nó báo cho bạn.
- Nó dùng một agent phụ cho mỗi tính năng để đọc code, nên app càng nhiều tính năng càng tốn token.

Bản gốc: [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md). Đã đổi chỗ tìm cho hợp với Claude Code, Antigravity và ChatGPT.
