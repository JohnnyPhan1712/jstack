# principle-type-system-discipline

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

[Type System Discipline](../../skills/principle-type-system-discipline/SKILL.md) giúp bạn phát hiện tham số bị tráo hoặc trạng thái vô lý. Agent phân biệt lỗi bắt được trước khi chạy với lỗi cần kiểm tra lúc chạy.

## Khi nào dùng

Dùng khi hai tham số có cùng dạng nhưng khác ý nghĩa. Trong [Johnny Mode](johnny-mode.md), bạn có thể nhắc bằng tiếng Việt như trong [chương 8](../guide/principles.md).

## Ví dụ

> Nếu truyền số giây vào chỗ nhận mili giây, có phát hiện được trước khi chạy không?

## Dấu hiệu chạy đúng

Agent chỉ ra ca sai bị từ chối và ca đúng được chấp nhận. Nếu chỉ kiểm tra được lúc chạy, bạn biết giới hạn đó.

[Bản gốc của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/principle-type-system-discipline/SKILL.md).
