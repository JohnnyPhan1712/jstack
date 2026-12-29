# 02 · Giao việc bằng Johnny Mode

Nêu đích đến và một dấu hiệu bạn có thể kiểm tra. [Johnny Mode](../skills/johnny-mode.md) chọn quy trình theo ý định. Khi bạn giao cả điều tra và sửa, agent kiểm tra nguyên nhân trước. Nếu chỉ hỏi, nó dừng ở câu trả lời.

Năm gợi ý tùy chọn từ [cách giao việc của Lauren](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/docs/guide/02-poteto-mode.md#what-goes-in-a-prompt) là mục tiêu, điều kiện xong, bằng chứng, điều đã biết và giới hạn. Một câu ngắn cũng đủ khi việc đã rõ.

| Bạn có thể nói | Quy trình | Kết quả và điểm dừng |
|---|---|---|
| “Vì sao bấm lưu hai lần lại trùng đơn?” | [Investigate](../../skills/johnny-mode/playbooks/investigate.md) | Dẫn nơi tạo đơn, nêu giả thuyết chưa thử. Chưa sửa. |
| “Sửa lỗi trùng đơn. Thử cả lần lưu bình thường.” | [Bug Fix](../../skills/johnny-mode/playbooks/bug-fix.md) | Tái hiện, sửa rồi đọc lại số đơn. Hỏi nếu chưa rõ trường hợp nào được tính là trùng. |
| “Dạy tôi cách đọc biểu đồ này rồi cho một bài tự làm.” | [Tìm hiểu](understand.md) | Nêu đơn vị, một ví dụ và câu hỏi kiểm tra. |
| “Tóm tắt báo cáo thành một trang, giữ nguyên số liệu.” | [Document](../../skills/johnny-mode/playbooks/document.md) | Tệp mở được, số khớp nguồn. Chờ phép gửi. |
| “Chia yêu cầu thành issue. Chỉ cho xem bản nháp.” | [Plan](../../skills/johnny-mode/playbooks/plan.md) | Mỗi việc có một kết quả và cách kiểm. Không ghi lên GitHub. |
| “Soát thay đổi, chỉ báo lỗi tái hiện được.” | [Kiểm tra chéo](../../skills/johnny-mode/SKILL.md#cross-agent-review) | Dẫn yêu cầu và các bước gây lỗi. Chưa sửa. |
| “Làm tiếp từ ghi chú lần trước.” | [Pick-up](../../skills/johnny-mode/playbooks/pick-up.md) | Xác nhận nhánh, tệp và phần đã kiểm tra lại trước khi làm tiếp. |

## Khi đang làm

“Thử thêm đầu vào rỗng” bổ sung tiêu chí cho việc hiện tại. “Việc mới, chỉ đọc báo cáo” đổi mục tiêu. “Dừng an toàn” yêu cầu [lưu tiến độ](letting-agents-run.md) ngay cả khi việc trước chưa xong.

Nếu chưa biết hỏi gì, nhờ [grilling](../skills/grilling.md) làm rõ một lựa chọn. Nếu cần hỏi người khác, [to-questionnaire](../skills/to-questionnaire.md) soạn câu hỏi để bạn xem trước. [Sharpen](../skills/sharpen.md) chỉ viết lại yêu cầu.

Chỉ chia việc song song nếu bạn đã cho phép, nền tảng hỗ trợ và các bên có thể làm độc lập. Mỗi tệp có một người ghi. [Chương 7](letting-agents-run.md) giải thích khi nào nên dùng cách này.

---

Có thể làm theo ví dụ mà không cài skill. [Xem các skill đang thử nghiệm](../../README.md#skills). Tham khảo [chương 2 của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/docs/guide/02-poteto-mode.md).

[← Chương trước](setup.md) · [Mục lục](README.md) · [Chương sau →](understand.md)
