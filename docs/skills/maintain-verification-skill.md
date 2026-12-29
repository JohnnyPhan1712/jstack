# maintain-verification-skill

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Đối chiếu hướng dẫn kiểm tra của dự án với mã nguồn và cách ứng dụng thực sự hoạt động. Agent chính trực tiếp thử từng tính năng. Nếu hướng dẫn đã cũ, agent sửa rồi thử lại. Nếu ứng dụng có lỗi, agent giữ nguyên điều kiện kiểm tra và báo lỗi riêng.

## Khi nào dùng

Sau khi đổi giao diện, lệnh hoặc cách khởi động ứng dụng. Nếu chưa có bộ kiểm tra hay danh sách tính năng, xem [create-verification-skill](create-verification-skill.md).

## Ví dụ

```text
/maintain-verification-skill Nút Lưu đã đổi thành Xác nhận. Kiểm tra lại
toàn bộ hướng dẫn trên bản thử. Chỉ sửa cục bộ.
```

Bạn nhận được danh sách thao tác đã thử, kết quả quan sát được, đường dẫn tới bằng chứng và phần hướng dẫn cần sửa.

## Cần có sẵn

Ứng dụng chạy được trên môi trường thử, có skill kiểm tra của dự án và danh sách tính năng. Có thể dùng bộ do bạn viết tay.

## Lưu ý

Nếu được phép và nền tảng hỗ trợ, mỗi tệp tính năng có một agent phụ chỉ đọc mã. Số lượt đọc tăng theo số tệp. Khi thiếu quyền hoặc tài nguyên, agent chính tự đọc lần lượt và báo giới hạn.

## Dấu hiệu chạy đúng

- `clean` khi đã thử đủ và hướng dẫn còn đúng.
- `changed` khi đã sửa và kiểm tra lại. Chỉ mở một PR cho các sửa đổi đã kiểm chứng nếu có đủ quyền push và mở PR.
- `blocked` khi còn thiếu bằng chứng bắt buộc. Agent nêu rõ bước bị chặn. Với kết quả này và `clean`, agent không mở PR.

[Bản gốc của Lauren Tan](https://github.com/cursor/plugins/blob/e8c120c934bfba4e95da2644a9fa573181c92bff/pstack/skills/maintain-verification-skill/SKILL.md).
