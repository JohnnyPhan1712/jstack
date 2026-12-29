# docx

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Giúp agent tạo, đọc và sửa file Word mà không làm hỏng file. Nó chỉ rõ những lỗi hay gặp, như bảng bị lệch hay mục lục trống. Tạo xong, agent đổi file ra hình từng trang và nhìn lại.

Nó cũng làm được sửa có theo dõi (Track Changes), ghi chú bên lề, và chấp nhận mọi thay đổi để ra bản sạch.

## Khi nào dùng

Bạn gõ `/docx` khi cần file Word. Claude Code và ChatGPT trên máy tính đã có sẵn skill cho cùng việc này và tự dùng nó, nên bản này có ích nhất trong Antigravity.

## Ví dụ

```text
/docx Sửa hợp đồng này: đổi thời hạn thanh toán từ 30 thành 15 ngày. Bật theo dõi thay đổi để bên kia thấy chỗ sửa.
```

Bạn nhận được file mới, trong đó chỗ cũ bị gạch và chỗ mới được đánh dấu.

## Cần có sẵn

LibreOffice, pandoc, `pdftoppm`, gói `docx` cho Node, gói `lxml` và `defusedxml` cho Python.

## Lưu ý

File `.doc` đời cũ được đổi sang `.docx` trước khi sửa.

Bản gốc: [Anthropic](https://github.com/anthropics/skills/tree/main/skills/docx). Đã sửa để chạy trên Windows.
