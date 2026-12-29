# 01 · Cài một lần, kiểm tra đúng bản

Trước khi cài, hãy nhờ agent đọc một tệp trong dự án và chỉ ra cách chạy kiểm tra. Bạn sẽ biết quyền nào đã có và còn thiếu gì. Nếu đã làm được việc cần làm, hãy giữ cách đó.

## Chọn một cách cài

- Muốn quản lý nhiều ứng dụng ở một nơi, dùng [CC Switch](../../README.md#cc-switch). Thêm kho và chọn ứng dụng đích. Nhánh `main` chỉ cung cấp những thay đổi đã được đưa lên đó. Kiểm tra nguồn của bản đã cài trước khi cập nhật.
- Muốn dùng riêng trong dự án hoặc từ bản trên đĩa, xem [Skills CLI](../../README.md#skills-cli). Xem danh sách trước khi chọn. Không cài thêm bằng cách thứ hai cho cùng ứng dụng và cùng skill.
- Để dùng trọn bộ như Johnny, chọn cả nhóm [nguyên tắc](principles.md). Nếu chỉ cần một việc, xem mục **Cần có sẵn** trên trang của skill trước. Kiểm tra chi phí dịch vụ, dữ liệu ra ngoài và quyền truy cập trước khi kết nối plugin hoặc MCP.

## Thử bằng một việc nhỏ

Mở phiên mới. Dùng bộ chọn skill của ứng dụng để xác nhận tên chỉ xuất hiện một lần. Có thể thay phần tên lệnh bằng cách gọi mà phiên hiện tại nhận.

| Môi trường | Cách thử | Bằng chứng cần xem |
|---|---|---|
| Claude Code | Chọn `/johnny-mode` trong dự án | Đúng nguồn tệp và chạy được lệnh chỉ đọc |
| Codex | Chọn `$johnny-mode` | Đường dẫn thực, phạm vi ghi và kết quả đọc |
| Antigravity | Tìm `johnny-mode` trong danh sách skill hoặc gọi theo tên | Mở đúng tệp và thử đúng công cụ của phiên |
| ChatGPT | Chọn `@johnny-mode` nếu hiện trong ứng dụng | Tự kiểm tra quyền đọc tệp, kể cả khi Codex đã đọc được |

> Kiểm tra cách chạy thử dự án. Chỉ đọc. Cho tôi xem nguồn hướng dẫn, Git đang ở nhánh nào và việc nào cần cấp quyền.

[Setup](../../skills/johnny-mode/playbooks/setup.md) đối chiếu bản đang nạp với bản bạn định dùng. Nếu hai bản khác nhau, kiểm tra bản cài trước khi sửa lời nhắc. Không tìm thấy lệnh thì có thể đưa tệp trong repo cho agent đọc trực tiếp. Cách đó chỉ xác nhận nội dung tệp.

Với dự án dùng lâu dài, kiểm tra chỗ ghi việc và [cách thử ứng dụng](checking-the-result.md#cho-mỗi-app-một-cách-để-thử) trước khi đề nghị tạo thêm. Nếu thiếu công cụ, xem [cách chọn phạm vi cài](checking-the-result.md#khi-thiếu-công-cụ).

---

Có thể làm theo ví dụ mà không cài skill. [Xem các skill đang thử nghiệm](../../README.md#skills). Tham khảo [chương 1 của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/docs/guide/01-setup.md).

[Mục lục](README.md) · [Chương sau →](asking-an-agent.md)
