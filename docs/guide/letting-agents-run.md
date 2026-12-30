# 07 · Giao việc dài và dừng an toàn

Bắt đầu từ một việc bạn đã biết cách kiểm tra. Ghi rõ đích đến, giới hạn chi phí, nơi được sửa và điều kiện dừng. Nếu dự án thiếu nơi theo dõi, [setup-issues](../skills/setup-issues.md) giúp khởi tạo một lần. [Writing for Agents](../skills/writing-for-agents.md) giúp viết điều kiện hoàn thành.

> Chuyển danh sách sang bố cục đã duyệt. Làm trong bản riêng. Dừng khi mọi trang đều mở được và giữ đúng số dòng. Lưu từng phần đã kiểm tra trên máy. Không push, không gửi tin. Nếu thiếu quyền, ghi lại rồi tiếp tục phần độc lập.

[Autonomous Run](../../skills/johnny-mode/playbooks/autonomous-run.md) theo từng kết quả. Khi sắp hết hạn mức, agent ghi mục tiêu, bằng chứng, việc dở và hành động tiếp theo. Xem [sổ quyết định của dự án](../../skills/johnny-mode/SKILL.md#tracker) để biết vì sao agent chọn cách đó. Agent được [tự tạo issue cho việc chờ bạn](../skills/johnny-mode.md#việc-chờ-bạn-xem) trong dự án của bạn. Agent cũng [tự đóng issue đã đủ điều kiện](../skills/johnny-mode.md#tự-đóng-issue). Quyền sửa issue được xét riêng.

## Chọn nơi chạy

| Phiên | Trước khi rời máy |
|---|---|
| Claude Code | Kiểm tra phiên dòng lệnh có cần tiến trình trên máy tiếp tục chạy và có quyền đọc worktree không. |
| Codex | Xác nhận tác vụ đang ở máy này hay đã thực sự được nhận ở môi trường từ xa. Đối chiếu phiên bản ở đích, kể cả commit chưa push. |
| Antigravity | Kiểm tra ứng dụng hoặc CLI nào đang giữ phiên, bằng chứng và công cụ thao tác có còn dùng được khi đổi phiên không. |

Nếu chỉ có phiên trên máy, đừng dựa vào việc agent sẽ tiếp tục sau khi tắt máy. Với phiên từ xa, kiểm tra bằng mã tác vụ, đầu ra và lần cập nhật. Không tự chuyển môi trường, tải tệp riêng hoặc bật lịch chạy. Nếu thiếu khả năng đánh thức lại, agent phải nêu lần quan sát cuối.

## Nhiều việc cùng lúc

Mặc định một agent thực hiện. Chỉ giao phần độc lập khi đã được phép và có lợi rõ ràng. Tách nơi ghi, để người điều phối kiểm tra đầu ra thật. Qua [Autopilot Stack](../../skills/johnny-mode/playbooks/autopilot-stack.md), agent lấy việc không bị chặn và dừng trước khi gộp. Không có quyền đăng PR thì chỉ có nháp cục bộ. [Autopilot Full](../../skills/johnny-mode/playbooks/autopilot-full.md) chỉ gộp phần được cấp phép sau khi kiểm tra lại ứng viên và tác động gián tiếp. Mỗi lần gửi tin vẫn cần bạn duyệt riêng.

## Dừng trước khi tắt máy

“Cứ làm tiếp trong lúc tôi đi” giữ việc đang chạy. “Dừng an toàn để tôi khởi động lại máy” kích hoạt [Pause Safely](../../skills/johnny-mode/playbooks/pause-safely.md). Agent dừng việc phụ, giữ thay đổi ngoài phạm vi và lưu commit `wip:` nếu có phần dở tách được và được phép. Ghi chú riêng còn trên đĩa ngay cả khi không thể commit. Agent không tự tắt máy.

## Đổi agent giữa chừng

Bạn chọn ứng dụng tiếp theo. Mở đúng thư mục và yêu cầu [đọc ghi chú](understand.md), kiểm tra nhánh, tệp đang dở và chạy lại một kiểm tra quan trọng. [Kiểm tra chéo](../skills/johnny-mode.md#kiểm-tra-chéo) chỉ đề nghị khi có bằng chứng tác giả. Thiếu bằng chứng thì giữ trạng thái chưa rõ.

---

Có thể làm theo ví dụ mà không cài skill. [Xem các skill đang thử nghiệm](../../README.md#skills). Tham khảo [chương 7 của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/docs/guide/07-overnight.md).

[← Chương trước](checking-the-result.md) · [Mục lục](README.md) · [Chương sau →](principles.md)
