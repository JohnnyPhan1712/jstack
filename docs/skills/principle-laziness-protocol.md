# principle-laziness-protocol

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

[Laziness Protocol](../../skills/principle-laziness-protocol/SKILL.md) giúp bạn tìm thay đổi nhỏ nhất giải quyết trọn yêu cầu. Nếu phải thêm một lớp xử lý, agent chỉ ra trường hợp nào cần lớp đó.

## Khi nào dùng

Dùng khi một yêu cầu nhỏ kéo theo nhiều lớp xử lý mới. Trong [Johnny Mode](johnny-mode.md), bạn có thể nhắc bằng tiếng Việt như trong [chương 8](../guide/principles.md).

## Ví dụ

> Phí giao hàng bị làm tròn sai. Có cần thêm cả bộ quy tắc mới không?

## Dấu hiệu chạy đúng

Agent truy ra phép tính dùng chung, thử sửa tại đó, rồi đối chiếu cả đơn miễn phí và đơn tính phí.

[Bản gốc của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/principle-laziness-protocol/SKILL.md).
