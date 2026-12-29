# principle-separate-before-serializing-shared-state

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

[Separate Before Serializing Shared State](../../skills/principle-separate-before-serializing-shared-state/SKILL.md) giúp bạn chia nơi ghi dữ liệu khi làm song song. Nếu buộc phải dùng một tệp chung, chỉ một bên được ghi tại mỗi thời điểm.

## Khi nào dùng

Dùng khi nhiều người hoặc agent cùng tạo kết quả. Trong [Johnny Mode](johnny-mode.md), bạn có thể nhắc bằng tiếng Việt như trong [chương 8](../guide/principles.md).

## Ví dụ

> Hai phần báo cáo có thể viết cùng lúc. Giữ một người ghép mục lục cuối cùng.

## Dấu hiệu chạy đúng

Mỗi phần có tệp riêng và chỉ một người sửa bản tổng hợp. Bản cuối giữ đủ cả hai phần.

[Bản gốc của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/principle-separate-before-serializing-shared-state/SKILL.md).
