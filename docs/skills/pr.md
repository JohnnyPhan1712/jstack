# pr

**Ai bắt đầu** · Bạn hoặc agent đều có thể gọi.

## Nó làm gì

Viết phần mô tả cho một **pull request**, tức là lời xin gộp code của bạn vào code chung trên GitHub. Bản mô tả có ba phần:

- **Tóm tắt**: một hình, sơ đồ hoặc đoạn so sánh nhỏ cho thấy thay đổi gì
- **Bằng chứng**: trước và sau, ví dụ ảnh màn hình hoặc kết quả test
- **Gộp vào có nguy hiểm không**: hoàn tác được không, và có thể làm hỏng chỗ nào

Người duyệt đọc xong là biết cần nhìn vào đâu.

## Khi nào dùng

Khi code đã xong và bạn sắp mở pull request. Agent cũng được tự dùng khi bạn nhờ nó viết mô tả.

## Ví dụ

```text
/pr Viết mô tả cho nhánh này, cho mình xem trước, chưa đăng.
```

## Lưu ý

Phần bằng chứng phải là thứ đã chạy thật. Nếu thấy mô tả ghi "test đạt" mà không có kết quả kèm theo, hãy hỏi lại.

Bản gốc: [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/pr/SKILL.md).
