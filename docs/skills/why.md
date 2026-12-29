# why

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Trả lời câu hỏi "**vì sao nó được làm như vậy?**" dựa trên lịch sử: các commit, trao đổi trong pull request, và nguồn khác nếu chưa đủ. Mỗi quyết định, kể cả lựa chọn ban đầu, có mã commit, số pull request hoặc liên kết nguồn đi kèm. Agent trích lời người viết, đánh dấu chỗ nào là suy đoán, và nói rõ điều gì lịch sử không trả lời được.

Không có nó, agent dễ nhìn code rồi tự nghĩ ra một lý do nghe hợp lý.

## Khi nào dùng

Bạn gõ `/why` trước khi bỏ một thứ trông vô lý, hoặc khi một thứ từng chạy mà nay hỏng. Muốn biết nó **chạy thế nào** thì dùng [how](how.md).

## Ví dụ

```text
/why Sao app lại chờ 3 giây rồi mới gửi thông báo?
```

Bạn nhận được câu trả lời kèm commit đã thêm khoảng chờ đó và lý do người viết ghi lại.

## Lưu ý

Dự án có ghi chú commit sơ sài thì câu trả lời có thể là "không tìm thấy lý do". Đó vẫn là câu trả lời đúng.

Bản gốc: [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/why/SKILL.md).
