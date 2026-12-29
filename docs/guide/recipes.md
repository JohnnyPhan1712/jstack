# 10 · Tra nhanh khi gặp vướng mắc

Chọn dòng gần với tình huống của bạn. Có thể dùng nguyên câu trong cột đầu.

| Bạn nói | Kết quả cần thấy | Điều dễ nhầm |
|---|---|---|
| “Kiểm tra tôi đang nạp bản nào.” | [01](setup.md) · [Setup](../../skills/johnny-mode/playbooks/setup.md) chỉ ra nguồn và thử đọc một tệp. | Bản trên máy có thể khác nhánh chính. |
| “Chỉ chia việc, chưa tạo issue.” | [02](asking-an-agent.md) · [Plan](../../skills/johnny-mode/playbooks/plan.md) trả bản nháp và quan hệ chặn. | Duyệt kế hoạch chưa cho phép đăng. |
| “Vì sao tổng thay đổi? Chưa sửa.” | [03](understand.md) · [Investigate](../../skills/johnny-mode/playbooks/investigate.md) chỉ ra hàng và công thức. | Một quan sát chưa chắc chứng minh nguyên nhân. |
| “Giữ bố cục ảnh, cho tôi thử thao tác mở bảng.” | [04](designing-an-interface.md) · [Feature](../../skills/johnny-mode/playbooks/feature.md) dựng một màn hình trước. | Ảnh không mô tả hết chuyển động. |
| “Nhập 50.000, lưu rồi mở lại.” | [05](build-and-clean.md) · [Bug Fix](../../skills/johnny-mode/playbooks/bug-fix.md) cho xem kết quả lưu. | Nhãn hiển thị có thể đúng dù dữ liệu sai. |
| “Bạn đã mở tệp vừa xuất chưa?” | [06](checking-the-result.md) · [Document](../../skills/johnny-mode/playbooks/document.md) kiểm từng trang. | Lệnh chạy xong chưa bảo đảm tệp đọc được. |
| “Thiếu công cụ thì tìm giúp tôi, chưa cài.” | [06](checking-the-result.md#khi-thiếu-công-cụ) · [Skills](../../skills/johnny-mode/playbooks/skills.md#tool-gaps) nêu lựa chọn, giá và quyền. | Thiếu đăng nhập khác với thiếu công cụ. |
| “Dừng an toàn để tôi tắt máy.” | [07](letting-agents-run.md) · [Pause Safely](../../skills/johnny-mode/playbooks/pause-safely.md) báo commit WIP nếu có và vị trí ghi chú. | Agent không tự tắt máy hoặc push. |
| “Đọc ghi chú trên đĩa và làm tiếp trong phiên mới.” | [07](letting-agents-run.md#đổi-agent-giữa-chừng) · [Pick-up](../../skills/johnny-mode/playbooks/pick-up.md) kiểm tra lại trạng thái trước khi sửa. | Quyền của phiên cũ có thể đã hết. |
| “Kiểm tra lại giả định ban đầu.” | [08](principles.md) · [Tra nguyên tắc](../../skills/johnny-mode/principles.md) tìm giả định chung của hai cách sửa hỏng. | Đừng chỉ thử lần thứ ba. |
| “Hai báo cáo đều thiếu đơn vị.” | [09](improving-agent-work.md) · [Correct](../../skills/johnny-mode/playbooks/correct.md) kiểm cả bản thiếu và bản đủ. | Chặn cả hai thì kiểm tra vẫn sai. |

---

Có thể làm theo ví dụ mà không cài skill. [Xem các skill đang thử nghiệm](../../README.md#skills). Tham khảo [chương 10 của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/docs/guide/10-recipes-and-pitfalls.md).

[← Chương trước](improving-agent-work.md) · [Mục lục](README.md)
