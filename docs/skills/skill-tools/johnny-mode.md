# johnny-mode

## Nó làm gì

Lệnh chính của jstack. Bạn đưa mục tiêu, nó **chọn cách làm và skill phù hợp, làm luôn, rồi cho xem bằng chứng**. Bạn không cần nhớ tên các skill khác.

Nó mở đầu bằng vài dòng: nó hiểu mục tiêu là gì, sẽ làm theo cách nào, dùng skill nào. Rồi nó bắt đầu, không chờ bạn trả lời. Có chín cách làm sẵn:

| Bạn muốn | Cách làm |
|---|---|
| Hiểu một thứ, tìm câu trả lời | investigate |
| Lập kế hoạch | plan |
| Thêm hoặc đổi tính năng | feature |
| Sửa lỗi | bug-fix |
| Thử vài ý tưởng để chọn | prototype |
| Tìm kết luận từ dữ liệu | data |
| Làm tài liệu, slide, bảng tính | document |
| Làm tiếp việc cũ, hoặc bàn giao | pick-up |
| Tìm, kiểm tra hay thử một skill | skills |

## Khi nào dùng

Bạn gõ `/johnny-mode` kèm mục tiêu cho bất kỳ việc thật nào. Đã biết rõ mình cần skill nào thì gọi thẳng skill đó.

## Ví dụ

```text
/johnny-mode Danh sách công việc mở rất chậm khi có hơn 500 việc. Tìm nguyên nhân và sửa. Cho tôi xem thời gian mở trước và sau.
```

## Lưu ý

- **Nó làm ngay** những gì dễ hoàn tác, kể cả sửa file. Chỉ muốn nghe ý kiến thì thêm "chưa sửa gì".
- **Nó hỏi trước** khi xóa dữ liệu, cài phần mềm, gửi tin, đăng, đẩy hay gộp code, tiêu tiền, hoặc đổi cài đặt tài khoản.

## Dấu hiệu chạy đúng

- Đầu câu trả lời có mục tiêu, cách làm và skill sẽ dùng.
- Cuối cùng có bằng chứng, phần chưa kiểm tra, và việc cần bạn quyết.

Dựa trên [`poteto-mode` của Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md), viết lại cho công việc của Johnny.
