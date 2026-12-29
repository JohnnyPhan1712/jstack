# latex-rescue

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Tìm lỗi gốc khi biên dịch LaTeX, sửa phần gây lỗi và kiểm tra lại từ đầu. Agent phân biệt lỗi cú pháp, thiếu gói, tham chiếu chưa giải quyết và lỗi dàn trang.

## Khi nào dùng

Khi tệp `.tex` không tạo được PDF mới hoặc kết quả còn hiện dấu hỏi ở chỗ dẫn nguồn. Nếu chỉ cần đổi mẫu, dùng quy trình định dạng LaTeX theo mẫu của nơi nhận.

## Ví dụ

```text
/latex-rescue Bài này biên dịch lỗi sau khi thêm bảng. Tìm nguyên nhân,
giữ số liệu và khóa trích dẫn, rồi kiểm tra bản PDF mới.
```

Bạn nhận được vị trí lỗi, thay đổi trong mã, kết quả biên dịch và các điểm còn phải xác nhận.

## Cần có sẵn

Có thể gửi đoạn nhật ký để chẩn đoán. Để xác nhận bản sửa, cần nguồn, tài nguyên và trình biên dịch đúng với dự án. [Công cụ kiểm tra kèm theo](../../skills/latex-rescue/references/build-check.md) dùng Python 3.10 trở lên và ghi kết quả vào thư mục mới.

## Lưu ý

Trên Windows, nếu `latexmk` không tìm được Perl, hãy kiểm tra đường dẫn trong phiên hiện tại. Có thể dùng Perl đã có, hoặc chạy đúng trình biên dịch và các bước xử lý tài liệu tham khảo. Agent không tự cài gói thiếu.

## Dấu hiệu chạy đúng

Có nhật ký từng lượt chạy và bản PDF vừa tạo. Agent báo riêng phần chưa kiểm tra được bằng mắt. Nếu công thức có nhiều cách hiểu, agent giữ nguyên và chỉ ra chỗ bạn cần quyết định.

[Bản gốc của Calix-L](https://github.com/Calix-L/awesome-latex-skills/blob/7c29d3cd47d58aee62a271625eb7a79940030732/latex-rescue/SKILL.md).
