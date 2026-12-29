# principle-make-operations-idempotent

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

[Make Operations Idempotent](../../skills/principle-make-operations-idempotent/SKILL.md) giúp bạn kiểm tra lệnh chạy lại có tạo thêm kết quả trùng hay không. Agent phân biệt yêu cầu cũ, yêu cầu mới và lần chạy bị ngắt.

## Khi nào dùng

Dùng khi một lệnh có thể bị gián đoạn hoặc gửi lại. Trong [Johnny Mode](johnny-mode.md), bạn có thể nhắc bằng tiếng Việt như trong [chương 8](../guide/principles.md).

## Ví dụ

> Thử ngắt sau khi ghi hóa đơn nhưng trước khi nhận kết quả. Chạy lại trong bản thử.

## Dấu hiệu chạy đúng

Cùng một yêu cầu chỉ tạo một hóa đơn. Yêu cầu mới vẫn tạo được hóa đơn khác. Agent nêu riêng nếu chưa thử đồng thời.

[Bản gốc của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/principle-make-operations-idempotent/SKILL.md).
