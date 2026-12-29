# pdf

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Đọc văn bản và bảng, tạo tài liệu, ghép hoặc tách trang và điền biểu mẫu. Agent phân biệt ô nhập sẵn với chỗ trống trên ảnh. Sau khi ghi, agent mở lại tệp và xem từng trang để phát hiện chữ mất dấu, ô lệch hoặc số liệu bị cắt.

## Khi nào dùng

Dùng khi tệp PDF là đầu vào hoặc đầu ra chính. Nếu cần sửa bản thảo LaTeX, hãy sửa từ nguồn bằng công cụ LaTeX phù hợp, rồi đối chiếu bản PDF mới.

## Ví dụ

```text
/pdf Điền số tiền 50.000 vào ô Tổng của mẫu này. Giữ bản gốc.
Mở lại bản đã điền, kiểm tra cả giá trị lưu và chữ hiện trên trang.
```

Bạn nhận một tệp mới, số trang đã xem và những ô cần kiểm tra lại.

## Cần có sẵn

Có thể tận dụng công cụ PDF của nền tảng. [Các công cụ kèm theo](../../skills/pdf/source.json) dùng Python và thư viện tùy công việc. Ảnh quét cần công cụ nhận dạng có dữ liệu đúng ngôn ngữ.

## Lưu ý

- Chọn đúng bản nếu nền tảng có sẵn một skill cùng tên. Kiểm tra nguồn trước khi cài thêm.
- [Công cụ điền biểu mẫu tĩnh](../../skills/pdf/FORMS.md) chỉ vẽ một dòng với bộ ký tự hạn chế. Với tiếng Việt có dấu, dùng công cụ nhúng được phông phù hợp rồi so từng chữ.
- Giữ tệp và ảnh xem trước ở nơi riêng tư. Agent không tự nộp biểu mẫu. Chỉnh sửa có thể ảnh hưởng đến chữ ký số.

[Bản gốc của Anthropic](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/pdf/SKILL.md).
