# principle-boundary-discipline

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

[Boundary Discipline](../../skills/principle-boundary-discipline/SKILL.md) giúp bạn phát hiện dữ liệu sai ngay tại chỗ tiếp nhận. Phần tính toán bên trong nhận dữ liệu đã kiểm tra, đúng loại và đơn vị.

## Khi nào dùng

Dùng khi dữ liệu từ bên ngoài đi vào quy trình xử lý. Trong [Johnny Mode](johnny-mode.md), bạn có thể nhắc bằng tiếng Việt như trong [chương 8](../guide/principles.md).

## Ví dụ

> Đọc ngày theo định dạng ngày/tháng/năm. Thử cả 31/02/2026 và 01/03/2026.

## Dấu hiệu chạy đúng

Ngày không có thật bị báo ở đúng dòng, ngày hợp lệ được hiểu là 1 tháng 3. Dòng sai không làm đổi dữ liệu đã lưu.

[Bản gốc của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/principle-boundary-discipline/SKILL.md).
