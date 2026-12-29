# Cải thiện môi trường làm việc của agent

Bạn đã hai lần nhắc agent sửa bảng danh mục sau khi chuyển một thư mục. Lần tới, bạn muốn thao tác chuyển tự sửa bảng, hoặc ít nhất có bước báo chính xác dòng nào sai.

Để tìm nguyên nhân từ cả phiên làm việc, dùng [retro](../skills/retro.md) trước khi chọn cách ngăn lỗi lặp lại.

## Khi phải nhắc lần thứ hai

Theo [cách xử lý lỗi lặp lại của Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md), hãy tìm hai lần sai cùng nguyên nhân rồi thử lần lượt, dừng khi có cách hiệu quả.

1. Để một nơi giữ dữ liệu gốc. Ví dụ, tạo danh mục từ tên thư mục.
2. Nếu viết phần mềm, giới hạn kiểu dữ liệu để loại trạng thái sai.
3. Cho công cụ kiểm tra báo chỗ sai và cách sửa.
4. Biến ví dụ từng sai thành bài kiểm thử.
5. Viết lời nhắc ngắn cho phần còn cần phán đoán.

Thử trên một bản sao. Cho agent làm lại việc từng sai và cả một việc tương tự nhưng hợp lệ. Nếu công cụ chặn cả hai thì vẫn cần sửa.

> Hai báo cáo gần nhất đều thiếu đơn vị tiền. Hãy xem có thể lấy đơn vị từ dữ liệu gốc không. Thử với báo cáo thiếu đơn vị và báo cáo đã ghi đúng. Chưa gửi báo cáo cho ai.

## Khi muốn rút gọn hướng dẫn

Theo [phương pháp no-prose](https://github.com/cursor/plugins/blob/main/pstack/skills/no-prose/SKILL.md), hãy gom ý trùng, tự động hóa phần kiểm tra được rồi đánh giá phần còn nghi ngờ. Giữ các giới hạn về quyền, dữ liệu riêng tư và quyết định của bạn.

Ví dụ, [lệnh khởi động của jstack](../../scripts/trials.mjs) tự liệt kê skill đến hạn xem lại. Agent chỉ cần báo danh sách, còn bạn chọn lúc xem.

> Rà AGENTS.md. Trước hết chỉ ra các ý trùng và việc có thể tự kiểm tra. Với phần còn lại, cho tôi xem bài thử, cách chấm và số lượt chạy dự kiến. Chưa xóa hướng dẫn.

Nếu cần thử, chọn một việc thật và quyết định trước thế nào là đạt. So sánh ba bản trên cùng model và công cụ, mỗi bản chạy ba lần độc lập.

| Bản | Agent được đọc |
|---|---|
| Đầy đủ | Toàn bộ hướng dẫn và skill hiện có |
| Riêng của dự án | Chỉ kiến thức đặc thù của dự án |
| Tối giản | Hướng dẫn gốc tối thiểu, không có skill hay tài liệu phụ |

Mỗi việc tốn **9 lượt làm**, chưa tính chấm. Kiểm tra agent đã đọc gì, giấu tên bản khi chấm và so cả điểm giữa lẫn từng tiêu chí. Nếu ba lần đều tìm đúng thư mục nhưng một lần quên xin phép, đừng bỏ quy tắc xin phép. Nếu các nhóm cùng thấy hướng dẫn đầy đủ từ đầu, kết quả chưa đủ để cắt chữ.

Có [johnny-mode](../skills/johnny-mode.md), bạn có thể dùng hai câu mẫu trên để bắt đầu.

[Xem những skill còn thử nghiệm](../../README.md#skills). Bạn có thể làm theo các bước trên mà không cần cài skill.
