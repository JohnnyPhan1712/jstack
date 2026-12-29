# Để agent tự chạy

Làm được nhiều việc mà không phải ngồi canh từng bước. Dựa trên [trang của Lauren Tan về việc chạy qua đêm](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/07-overnight.md), vốn viết cho việc lập trình.

Hãy đi lên theo thứ tự này. Nhảy cóc chỉ tạo ra nhanh hơn những kết quả chưa ai kiểm tra.

```text
một việc, bạn ngồi xem  →  một việc, agent tự chạy  →  nhiều việc cùng lúc
```

## Trước khi để agent chạy một mình

Khi viết `AGENTS.md`, bạn có thể dùng [writing-for-agents](../skills/writing-for-agents.md) để làm rõ việc nào cần bạn duyệt và cách kiểm tra khi làm xong.

Nếu dự án chưa có chỗ chung để theo dõi việc còn mở, dùng [setup-issues](../skills/setup-issues.md) một lần cho dự án đó để các agent biết tìm và cập nhật việc ở đâu.

Cả bốn điều phải đúng:

- [ ] Bạn đã tự làm loại việc này một lần, hoặc đã xem agent làm, nên biết thế nào là tốt.
- [ ] Agent có đủ thứ nó cần: file, công cụ, quyền truy cập.
- [ ] Bước nào cũng kiểm tra được, và khi kiểm tra không đạt thì việc dừng lại. Với app, hãy [chuẩn bị cách để thử](checking-the-result.md#cho-mỗi-app-một-cách-để-thử) trước.
- [ ] Những lỗi từng gặp giờ đã có bước kiểm tra hoặc công cụ ngăn lại.

## Nói gì khi giao việc

```text
Chuyển mọi trang sang bố cục mới, trong một bản sao riêng của dự án.
Xong nghĩa là không còn trang nào dùng bố cục cũ và trang nào cũng mở được không lỗi.
Mỗi lần chỉ sửa một chỗ nhỏ, kiểm tra xong mới sửa tiếp, và ghi lại các quyết định kèm lý do.
Bạn được tự lưu công việc, không cần hỏi. Không đăng lên mạng, không xóa dữ liệu, không nhắn cho ai.
Nếu bị kẹt, hãy dừng và ghi lại những gì đã thử.
```

Lời giao này nói rõ thế nào là xong, làm ở đâu, được phép làm gì và khi nào dừng. "Làm việc này trong bốn tiếng" không phải là đích đến: bạn sẽ nhận được bốn tiếng bận rộn, không phải một kết quả.

## Khi nào agent nên hỏi bạn?

| Loại hành động | Agent nên |
|---|---|
| Dễ hoàn tác: sửa trên bản sao, viết nháp, chia nhỏ việc | Làm luôn, rồi cho bạn xem |
| Khó hoàn tác: xóa dữ liệu, gửi tin nhắn, đăng lên mạng, tiêu tiền | Hỏi trước, lần nào cũng vậy |
| Sản phẩm nên như thế nào | Hỏi bạn. Đó là quyết định của bạn |

Theo [Never Block on the Human](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-never-block-on-the-human/SKILL.md). Phần tiêu tiền là chúng tôi thêm vào.

## Khi bạn quay lại

Đọc các quyết định, không cần đọc từng dòng công việc. Hãy hỏi:

```text
Tóm tắt cho tôi. Bạn đã quyết định gì và vì sao, bằng chứng đâu, và việc gì đang cần tôi?
```

## Đổi agent giữa chừng

Bạn tự mở agent muốn dùng rồi gọi [johnny-mode](../skills/johnny-mode.md#kiểm-tra-chéo). Lệnh này dùng được ở mọi dự án mà agent đã cài skill. Bạn không cần chép quy tắc vào từng dự án.

Ví dụ, Antigravity làm bộ lọc, Codex sửa cách lưu lựa chọn. Khi bạn mở Claude Code, nó có thể hỏi một lần cho cả hai phần.

> Antigravity làm bộ lọc và Codex sửa phần lưu. Bạn muốn mình kiểm tra xem bộ lọc có còn đúng khi mở lại trang không?

Bạn có thể trả lời “Chỉ kiểm tra, chưa sửa”. Nếu chỉ muốn xem phần Codex làm, nói rõ phần đó. Với tài liệu chưa lưu vào Git, ghi ngay bên cạnh việc đang theo dõi, chẳng hạn “Codex sửa bảng chi phí, chưa ai kiểm tra công thức”.

Ghi chú kiểm tra nằm trên máy này. Khi đổi máy hoặc gộp nhiều commit thành một, hãy đối chiếu lại bằng chứng trước khi coi việc đã được kiểm tra. Nếu thiếu dấu tác giả, agent phải nói rõ là chưa biết ai làm.

## Nhiều việc cùng lúc

- **Chọn các việc không phụ thuộc nhau.**
- **Cho mỗi việc một bản sao riêng** của dự án, ví dụ mỗi việc một git worktree. Các agent dùng chung một thư mục sẽ ghi đè lên nhau.
- **Để một agent khác kiểm tra.** Agent làm ra không nên là agent duyệt.
- **Giữ quyền gật đầu cuối cùng** cho tới khi các bước kiểm tra đã đủ để bạn tin.

Muốn đưa ra nhiều pull request theo cách này thì cần thêm hai thứ: [cách để agent thử app](checking-the-result.md#cho-mỗi-app-một-cách-để-thử), và một thứ theo dõi từng pull request cho tới khi nó được gộp. jstack chưa có gì cho phần thứ hai.

[Xem những skill còn thử nghiệm](../../README.md#skills). Bạn có thể làm theo các bước trên mà không cần cài skill.
