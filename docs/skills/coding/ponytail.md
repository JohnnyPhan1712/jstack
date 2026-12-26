# ponytail

## Nó làm gì

Bắt agent làm như một lập trình viên giỏi nhưng lười: **viết ít code nhất mà vẫn xong trọn việc**. Trước khi viết, nó hỏi lần lượt: có thật sự cần không, dự án đã có sẵn chưa, trình duyệt hay ngôn ngữ đã làm được chưa.

Nó vẫn giữ kiểm tra dữ liệu nhập, xử lý lỗi, bảo mật và những gì bạn yêu cầu.

## Khi nào dùng

Khi agent hay viết thừa, thêm tùy chọn không ai cần hoặc cài thêm thư viện cho việc nhỏ. Agent cũng được tự dùng khi viết code. Muốn sắp lại code cũ đang rối thì dùng [improve-codebase-architecture](improve-codebase-architecture.md).

## Ví dụ

```text
/ponytail Thêm ô chọn ngày giao hàng vào form, không nhận ngày đã qua.
```

Bạn nhận được bản sửa ngắn, cuối câu trả lời có một hai dòng nói phần nào đã bỏ qua hoặc chưa kiểm tra.

## Lưu ý

- Bật lên là nó giữ **cả phiên**. Muốn tắt thì gõ `stop ponytail`.
- Có ba mức: `lite` chỉ gợi ý cách gọn hơn, `full` là mặc định, `ultra` còn hỏi lại cả yêu cầu của bạn.
- Yêu cầu mơ hồ sẽ nhận bản nhỏ nhất làm được việc chính. Cần thêm gì thì nói rõ từ đầu.

Bản gốc: [Dietrich Gebert](https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail/SKILL.md).
