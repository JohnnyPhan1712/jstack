# tdd

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Sửa lỗi theo thứ tự: viết một test nhỏ bắt đúng lỗi đó, chạy để thấy nó **hỏng**, sửa code, rồi chạy lại để thấy nó **qua**. Nhờ vậy bạn có bằng chứng lỗi đã hết, và nếu lỗi quay lại thì test sẽ báo.

Nếu viết test quá tốn công, agent không cố viết cho có. Nó dùng cách kiểm tra gần nhất, như một lệnh chạy lại lỗi, và nói rõ lý do.

## Khi nào dùng

Bạn gõ `/tdd` khi lỗi rõ ràng và dự án có sẵn cách chạy test. Với lỗi chỉ thấy trên màn hình, hãy cho agent dùng thử app, xem [create-verification-skill](create-verification-skill.md).

## Ví dụ

```text
/tdd Đơn hàng có mã giảm giá 100% vẫn bị tính 1 đồng.
```

Bạn nhận được tên test, kết quả hỏng trước khi sửa, kết quả qua sau khi sửa, và phần code đã đổi.

## Lưu ý

Một test qua chỉ chứng minh đúng lỗi đó đã hết, không chứng minh cả app chạy đúng.

Bản gốc: [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/tdd/SKILL.md).
