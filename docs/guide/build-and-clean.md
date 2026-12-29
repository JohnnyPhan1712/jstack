# 05 · Xây từng phần và dọn mã

Chọn đầu vào có thể làm lộ lỗi. Xem người dùng nhận gì và dữ liệu thực sự được lưu ra sao. Làm từng bước nhỏ đến khi đúng rồi mới dọn phần dư.

> Ở ô tiền đồng, `50.000` phải lưu thành 50000. Thử cả `50000`, `0` và `50.00`. Từ chối cách nhập sai thay vì tự đoán. Mở lại bản ghi để kiểm tra.

Trong [lần thử trước](https://github.com/JohnnyPhan1712/jstack/issues/19), một cách viết ngắn hơn đã lưu 50 đồng. Hãy so các phương án bằng cùng đầu vào. Chỉ xét độ gọn giữa các bản cho kết quả đúng.

1. Với [TDD](../skills/tdd.md), agent chọn nơi kiểm tra mà người dùng hoặc mã gọi thực sự đi qua. Thấy lỗi trước rồi sửa vừa đủ. Nếu khó tự động hóa, lưu lệnh hoặc thao tác lặp lại được.
2. Khi [sửa lỗi](../../skills/johnny-mode/playbooks/bug-fix.md), loại từng giả thuyết bằng bằng chứng và gỡ thay đổi thử sai. Nếu chậm, đo trước và sau trên cùng tải.
3. Khi [thêm tính năng](../../skills/johnny-mode/playbooks/feature.md), thử cả nơi gọi khác. Lược câu giải thích lặp lại mã và nhánh thừa do chính thay đổi tạo ra. Giữ lý do khó suy ra và kiểm tra bảo vệ dữ liệu.
4. Khi [đổi cấu trúc](../../skills/johnny-mode/playbooks/refactoring.md), giữ kết quả cũ và thử lại đầu vào biên. Tách sửa lỗi và thay đổi hành vi ra riêng. Dùng [Improve Codebase Architecture](../skills/improve-codebase-architecture.md) nếu cần tìm phần đáng tách trước.

Lưu từng phần có thể hoàn tác riêng. Xem [cách bàn giao bằng chứng](checking-the-result.md) trước khi chia sẻ.

---

Có thể làm theo ví dụ mà không cài skill. [Xem các skill đang thử nghiệm](../../README.md#skills). Tham khảo [chương 5 của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/docs/guide/05-build-and-clean.md).

[← Chương trước](designing-an-interface.md) · [Mục lục](README.md) · [Chương sau →](checking-the-result.md)
