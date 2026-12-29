# latex-fmt

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Soạn hoặc chỉnh bài LaTeX theo mẫu giảng viên, hội nghị hay tạp chí. Agent đối chiếu bố cục, số trang, bảng, công thức và trích dẫn với yêu cầu cụ thể. Khi chỉ đổi mẫu, agent giữ nguyên nội dung và số liệu.

## Khi nào dùng

Khi có đề bài, mẫu hoặc quy định trình bày cần áp dụng. Nếu việc chính là sửa lỗi biên dịch, dùng [latex-rescue](latex-rescue.md).

## Ví dụ

```text
/latex-fmt Dùng mẫu hai cột giảng viên gửi. Giữ nguyên số liệu và công thức.
Kiểm tra bảng đầu tiên có tràn cột và các tham chiếu có đúng không.
```

Bạn nhận bản nguồn đã sửa, bản PDF nếu biên dịch được và danh sách yêu cầu đã đạt, chưa đạt hoặc chưa thể kiểm tra.

## Cần có sẵn

Cung cấp mẫu hoặc chỉ rõ nơi nộp, năm và vòng xét bài. Để biên dịch cần đúng bộ công cụ LaTeX, phông chữ, hình và dữ liệu trích dẫn của dự án.

## Lưu ý

- Agent giữ nguyên tệp mẫu chính thức. Nếu thiếu yêu cầu hoặc số liệu, agent nêu chỗ trống để bạn bổ sung.
- Khi cần ẩn danh, kiểm tra cả tài liệu bổ sung và thông tin tác giả trong PDF. Agent không tự tải bài lên hay nộp bài.

## Dấu hiệu chạy đúng

Agent dẫn tới quy định đã dùng, chỉ vị trí kết thúc phần tính giới hạn trang và báo kết quả xem từng trang. Khi chưa có mẫu xác thực, các yêu cầu tương ứng vẫn để ngỏ.

[Bản gốc của Calix-L](https://github.com/Calix-L/awesome-latex-skills/blob/7c29d3cd47d58aee62a271625eb7a79940030732/latex-fmt/SKILL.md).
