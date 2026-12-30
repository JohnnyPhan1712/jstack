# johnny-mode

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Lệnh chính của jstack. Bạn đưa mục tiêu, nó **chọn cách làm và skill phù hợp, làm luôn, rồi cho xem bằng chứng**. Bạn không cần nhớ tên các skill khác.

Với việc lớn, nó nói ngắn gọn mục tiêu, cách làm và skill sẽ dùng, rồi bắt đầu mà không chờ bạn trả lời.

Nếu [thiếu công cụ](../guide/checking-the-result.md#khi-thiếu-công-cụ), agent tự tìm và đề xuất nơi cài. Agent chờ bạn duyệt trước khi cài hoặc cấp quyền, đồng thời tiếp tục những phần làm được.

| Bạn muốn | Cách làm |
|---|---|
| Hiểu một thứ, tìm câu trả lời | [investigate](../../skills/johnny-mode/playbooks/investigate.md) |
| Lập kế hoạch | [plan](../../skills/johnny-mode/playbooks/plan.md) |
| Thêm hoặc đổi tính năng | [feature](../../skills/johnny-mode/playbooks/feature.md) |
| Sửa lỗi | [bug-fix](../../skills/johnny-mode/playbooks/bug-fix.md) |
| Ngăn một lỗi cứ lặp lại | [correct](../../skills/johnny-mode/playbooks/correct.md) |
| Kiểm tra hướng dẫn nào có thể rút gọn | [no-prose](../../skills/johnny-mode/playbooks/no-prose.md) |
| Thử vài ý tưởng để chọn | [prototype](../../skills/johnny-mode/playbooks/prototype.md) |
| Tìm kết luận từ dữ liệu | [data](../../skills/johnny-mode/playbooks/data.md) |
| Làm tài liệu, slide, bảng tính | [document](../../skills/johnny-mode/playbooks/document.md) |
| Làm tiếp việc cũ khi đổi phiên hoặc đổi agent | [pick-up](../../skills/johnny-mode/playbooks/pick-up.md) |
| Kiểm tra lần đầu, phát hiện bản cài trùng | [setup](../../skills/johnny-mode/playbooks/setup.md) |
| Làm liên tục tới khi đủ bằng chứng | [autonomous-run](../../skills/johnny-mode/playbooks/autonomous-run.md) |
| Dừng an toàn trước khi tắt máy hay hết hạn mức | [pause-safely](../../skills/johnny-mode/playbooks/pause-safely.md) |
| Soạn hoặc mở PR theo quyền đã giao | [opening-a-pr](../../skills/johnny-mode/playbooks/opening-a-pr.md) |
| Theo dõi PR, góp ý và CI | [babysit](../../skills/johnny-mode/playbooks/babysit.md) |
| Kiểm tra bản sẽ gộp và điểm phải dừng | [shipping](../../skills/johnny-mode/playbooks/shipping.md) |
| Làm hàng đợi issue đến trước bước gộp | [autopilot-stack](../../skills/johnny-mode/playbooks/autopilot-stack.md) |
| Điều phối gộp khi có phép rõ ràng | [autopilot-full](../../skills/johnny-mode/playbooks/autopilot-full.md) |
| Đổi cấu trúc và giữ nguyên hành vi | [refactoring](../../skills/johnny-mode/playbooks/refactoring.md) |
| Tìm, kiểm tra hay thử một skill | [skills](../../skills/johnny-mode/playbooks/skills.md) |

### Làm tiếp việc cũ

Ví dụ, gõ `/johnny-mode pick-up phần sửa giỏ hàng`. Agent tìm lại cuộc trò chuyện hoặc lịch sử dự án mà nó đọc được, đối chiếu với các file hiện tại rồi làm tiếp phần còn dở. Bạn không cần tạo file trung gian.

### Khi thiết kế giao diện

Agent giữ mẫu đã chọn và làm một màn hình có thao tác chính để bạn duyệt trước khi nhân rộng. Nếu sản phẩm mới chưa rõ phong cách, agent cho bạn chuyển giữa hai hoặc ba hướng rồi chờ chọn. Việc nhỏ hoặc phần đã giao quyền tự chọn có thể thực hiện ngay. Xem [cách giao mẫu](../guide/designing-an-interface.md) và [kiểm tra giao diện](../../skills/johnny-mode/playbooks/feature.md#screen-checks).

### Khi dùng nhiều công cụ

Khi tra cứu hoặc xem xét một skill, agent đọc nguồn công khai bằng công cụ có sẵn trước. Nếu thiếu nội dung bài viết, bình luận, tệp hoặc phụ đề, agent có thể dùng [Agent Reach](../../skills/johnny-mode/playbooks/investigate.md#source-lookup) ở chế độ chỉ đọc. Nếu vẫn thiếu, agent báo rõ phần chưa kiểm chứng.

Khi thiết kế, agent ưu tiên mẫu bạn đã chọn. Nếu thiếu mẫu, agent nói rõ còn thiếu gì và [chỉ tìm ở InspoMCP, Refero, DesignTaste hay Lucian khi bạn bảo](../../skills/johnny-mode/playbooks/feature.md#screen-design).

Johnny ưu tiên Codex hoặc Claude Code để làm mẫu và cải tiến jstack. Antigravity đối chiếu sản phẩm với mẫu đã duyệt nếu có, tự sửa và kiểm tra lại. Khi [thử thay đổi cho Antigravity](../../skills/johnny-mode/playbooks/skills.md), agent chuyển mẫu thành các bước kiểm tra và báo phần nào đã kiểm chứng trực tiếp. Chỉ so hai lượt độc lập khi cần phân biệt tác dụng của hướng dẫn.

### Lưu công việc bằng Git

Trong mọi dự án dùng Git, [quy trình Git của Johnny Mode](../../skills/johnny-mode/playbooks/git.md) tự chia việc theo mục đích. Mỗi phần đã kiểm tra đạt và có thể hoàn tác riêng sẽ được commit trên máy mà không cần hỏi bạn, trừ khi bạn hoặc dự án có quy định khác. Mỗi commit ghi tên từng agent tham gia, ví dụ `Agent: Codex`.

Agent báo mã commit, ai làm và phần còn lại. Nếu không tách được thay đổi của mình khỏi việc khác, agent để nguyên phần đó và báo lý do. [Mỗi lần push](../../skills/johnny-mode/SKILL.md#when-to-ask) mặc định cần bạn đồng ý. Bạn có thể cho phép nhiều lần trên nhánh làm việc cụ thể trong một đợt. Nhánh chính vẫn cần phép riêng.

Worktree là thư mục làm việc phụ của cùng một dự án. Sau khi PR được gộp, agent [tự dọn worktree](../../skills/johnny-mode/playbooks/git.md#worktree-cleanup) nếu mọi thay đổi đã lưu, không có phiên nào đang dùng và ghi chú riêng đã được chép về thư mục chính. Nhánh vẫn được giữ. Thiếu một điều thì agent giữ nguyên và báo lý do. Bản thử chưa gộp luôn phải hỏi bạn.

### Việc chờ bạn xem

Khi bạn giao việc dài, agent tự tạo issue trong dự án của bạn nếu gặp vấn đề hoặc cần bạn chọn. Cuối đợt, agent [liệt kê các issue đang chờ bạn](../../skills/johnny-mode/SKILL.md#work-waiting-for-the-user).

Nếu nhìn dễ hiểu hơn đọc, agent làm thêm báo cáo HTML, lưu tại `reports/issue-<số>.html` trong thư mục ghi chú của dự án và đính ảnh chụp vào issue. Với jstack, thư mục đó là `scratch/`. File HTML chỉ mở được trên máy đã tạo nó. Ảnh có thông tin riêng tư không được đưa lên repo công khai.

### Tự đóng issue

Trong dự án của bạn, agent [tự đóng issue](../../skills/johnny-mode/SKILL.md#tracker) khi đủ các điều kiện:

- thay đổi đã nằm trên nhánh chính ở GitHub
- mọi mục "Xong khi" đều có bằng chứng
- không còn issue con hoặc issue chặn đang mở
- phần chưa thử nằm ngoài "Xong khi" và đã có issue khác theo dõi

Agent ghi bằng chứng trước khi đóng. Thiếu một điều thì giữ mở và ghi phần còn lại. Bỏ một issue không làm nữa hoặc xóa issue vẫn phải hỏi bạn.

### Kiểm tra chéo

Mỗi lần gọi lệnh, agent xem ai đã làm phần việc liên quan. Codex và Claude Code đều có thể đề nghị kiểm tra phần của nhau và của Antigravity. Mỗi lần chỉ đề nghị một lượt cho toàn bộ phần phù hợp. Antigravity không tự đề nghị. Bạn vẫn chọn agent và việc chính vẫn tiếp tục trong lúc chờ trả lời.

Với việc chưa commit, agent xem thay đổi hiện tại và bản ghi công việc trước. Nếu chưa rõ ai làm, nó tìm từ phiên mới nhất trong cùng dự án, theo [giới hạn 3 ngày của recall](recall.md#lưu-ý). Nó đối chiếu thao tác sửa thành công với nội dung còn lại rồi dừng khi đủ bằng chứng. Nếu hai agent sửa chồng lên nhau, nó nêu phần chưa rõ và đề nghị kiểm tra chung.

Agent bỏ qua phần đã được kiểm tra ở mức tương ứng hoặc bạn đã từ chối với chính agent đó. Nếu có thay đổi mới, nó có thể hỏi lại. Khi không có Git, agent dựa vào lịch sử và bản ghi công việc có sẵn. Nếu chỉ còn câu trả lời trong phiên cũ, phiên mới có thể không biết ai đã làm gì.

Xem [28 nguyên tắc](../guide/principles.md) để nhắc bằng tiếng Việt và nhận ra khi nào một nguyên tắc đã thay đổi cách làm.

## Khi nào dùng

Agent ưu tiên skill ở `trusted`. Nó dùng skill ở `trial` khi bạn gọi tên, hoặc khi không có skill `trusted` nào làm được bước đó, và sẽ nói rõ skill đó còn đang thử.

Bạn gõ `/johnny-mode` kèm mục tiêu cho bất kỳ việc thật nào. Đã biết rõ mình cần skill nào thì gọi thẳng skill đó.

## Ví dụ

```text
/johnny-mode Danh sách công việc mở rất chậm khi có hơn 500 việc. Tìm nguyên nhân và sửa. Cho tôi xem thời gian mở trước và sau.
```

## Cần có sẵn

Không bắt buộc MCP riêng cho lệnh này. Kiểm tra [công cụ có sẵn và bản đang dùng](../guide/setup.md) trước. Chỉ bổ sung công cụ khi thiếu một khả năng cụ thể. Không ghi thông tin đăng nhập vào yêu cầu hay repo.

## Lưu ý

- [Rà hướng dẫn](../guide/improving-agent-work.md) có thể chỉ dừng ở bước đọc. Thử đầy đủ cần 9 lượt làm cho mỗi việc, chưa tính chấm.

- **Nó làm ngay** những gì dễ hoàn tác, kể cả sửa file. Chỉ muốn nghe ý kiến thì thêm "chưa sửa gì".
- Sau khi gộp PR, [agent tự đối chiếu từng issue](../../skills/johnny-mode/SKILL.md#tracker) và đóng mục đã đủ bằng chứng trên các dự án của Johnny, trừ khi dự án hoặc bạn giới hạn quyền. Mục còn thiếu kiểm thử hay quyết định vẫn mở và ghi rõ phần còn lại. Muốn đóng vì bỏ việc, agent phải hỏi riêng.
- **Nó kiểm tra quyền** trước khi xóa dữ liệu, cài phần mềm, đăng, đẩy hay gộp code, tiêu tiền hoặc đổi cài đặt tài khoản.
- Khi [đánh giá skill](../../.agents/managing-skills.md#entry-comparison), agent kiểm tra từng bước đối với quy trình và đo trực tiếp đối với kết quả có thể đo. Khi cần bạn chọn theo gu, agent giữ kín nhãn và đưa hai bản độc lập có cùng điều kiện. Có thể chọn một bản, hòa, cả hai chưa đạt hoặc để sau.
- Khi sửa skill, lưu bản gốc để thử ba trường hợp gồm lỗi cũ, tình huống mới cùng loại và hành vi đã chạy đúng. [Đủ bằng chứng](../../.agents/managing-skills.md#final-review) mới áp dụng quyền nâng trạng thái có sẵn.
- Khi bạn giao tự chốt, agent ghi quyết định, lý do và dấu hiệu cần xem lại ở nơi được phép. Lệnh dừng có hiệu lực ngay. Gửi từng tin nhắn vẫn cần bạn duyệt riêng dù agent đang làm tự động.

## Dấu hiệu chạy đúng

- Khi việc lớn, đầu câu trả lời có mục tiêu, cách làm và skill sẽ dùng.
- Cuối cùng có bằng chứng, phần chưa kiểm tra, và việc cần bạn quyết.

Dựa trên [`poteto-mode` của Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md), viết lại cho công việc của Johnny.
