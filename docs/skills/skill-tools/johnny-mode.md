# johnny-mode

## Nó làm gì

Lệnh chính của jstack. Bạn đưa mục tiêu, nó **chọn cách làm và skill phù hợp, làm luôn, rồi cho xem bằng chứng**. Bạn không cần nhớ tên các skill khác.

Nó nói ngắn gọn mục tiêu, cách làm và skill sẽ dùng, rồi bắt đầu mà không chờ bạn trả lời.

| Bạn muốn | Cách làm |
|---|---|
| Hiểu một thứ, tìm câu trả lời | investigate |
| Lập kế hoạch | plan |
| Thêm hoặc đổi tính năng | feature |
| Sửa lỗi | bug-fix |
| Ngăn một lỗi cứ lặp lại | correct |
| Kiểm tra hướng dẫn nào có thể rút gọn | no-prose |
| Thử vài ý tưởng để chọn | prototype |
| Tìm kết luận từ dữ liệu | data |
| Làm tài liệu, slide, bảng tính | document |
| Làm tiếp việc cũ khi đổi phiên hoặc đổi agent | pick-up |
| Tìm, kiểm tra hay thử một skill | skills |

### Làm tiếp việc cũ

Ví dụ, gõ `/johnny-mode pick-up phần sửa giỏ hàng`. Agent tìm lại cuộc trò chuyện hoặc lịch sử dự án mà nó đọc được, đối chiếu với các file hiện tại rồi làm tiếp phần còn dở. Bạn không cần tạo file trung gian.

### Khi thiết kế giao diện

Agent giữ mẫu bạn đã chọn hoặc giao diện sẵn có. Nếu yêu cầu đã rõ, agent dựng thẳng. Nếu chưa rõ phong cách, agent tự phác hai hoặc ba hướng rồi chọn phương án phù hợp nhất. Bạn có thể yêu cầu xem phác thảo trước khi dựng. Agent chỉ dùng skill thiết kế khi bạn yêu cầu hoặc có vấn đề cụ thể cần xử lý.

Mặc định bạn chỉ duyệt lần cuối. Agent tự thử thao tác trên điện thoại và máy tính, sửa lỗi rồi gửi bản chạy được, ảnh và kết quả [kiểm tra giao diện](../../../skills/trusted/skill-tools/johnny-mode/playbooks/feature.md#screen-checks).

### Khi dùng nhiều công cụ

Khi tra cứu hoặc xem xét một skill, agent đọc nguồn công khai bằng công cụ có sẵn trước. Nếu thiếu nội dung bài viết, bình luận, tệp hoặc phụ đề, agent có thể dùng [Agent Reach](../../../skills/trusted/skill-tools/johnny-mode/playbooks/investigate.md#source-lookup) ở chế độ chỉ đọc. Nếu vẫn thiếu, agent báo rõ phần chưa kiểm chứng.

Khi thiết kế, agent ưu tiên mẫu bạn đã chọn. Nếu thiếu mẫu, agent có thể [tra bố cục bằng InspoMCP hoặc tìm phông chữ và bảng màu bằng DesignTaste](../../../skills/trusted/skill-tools/johnny-mode/playbooks/feature.md#screen-design).

Johnny ưu tiên Codex hoặc Claude Code để làm mẫu và cải tiến jstack. Antigravity đối chiếu sản phẩm với mẫu đã duyệt nếu có, tự sửa và kiểm tra lại. Khi [thử thay đổi cho Antigravity](../../../skills/trusted/skill-tools/johnny-mode/playbooks/skills.md), agent so hai lượt có và không có hướng dẫn trên cùng đề, rồi báo phần nào đã đạt mức của mẫu.

## Khi nào dùng

Một skill có thể được nhắc trong playbook khi còn ở `trial`. Agent chỉ dùng các skill của jstack trong công việc hằng ngày khi chúng đã lên `trusted`.

Bạn gõ `/johnny-mode` kèm mục tiêu cho bất kỳ việc thật nào. Đã biết rõ mình cần skill nào thì gọi thẳng skill đó.

## Ví dụ

```text
/johnny-mode Danh sách công việc mở rất chậm khi có hơn 500 việc. Tìm nguyên nhân và sửa. Cho tôi xem thời gian mở trước và sau.
```

## Cần có sẵn

`johnny-mode` chạy được ngay mà không cần cài thêm MCP nào. Nếu muốn agent tự tìm mẫu giao diện, font và bảng màu thay vì bạn tự chọn thủ công, bạn có thể cài thêm các MCP tùy chọn ngoài jstack:

| MCP | Để làm gì | Tài khoản | Cách cài |
|---|---|---|---|
| [InspoMCP](https://inspomcp.dev/mcp) (`inspo`) | Tự tra bố cục web thật, ảnh máy tính/điện thoại, `DESIGN.md` và component mẫu | Miễn phí, không cần tài khoản | Claude Code: `claude mcp add --scope user inspo -- npx -y inspo-mcp`. Antigravity: thêm mục `inspo` chạy `npx -y inspo-mcp` vào `~/.gemini/config/mcp_config.json`. |
| [DesignTaste MCP](https://designtaste.wtf/mcp/) (`designtaste`) | Tự tra font miễn phí kèm giấy phép, bảng màu có độ tương phản và tạo link moodboard | Miễn phí, cần đăng nhập GitHub lấy biến `DESIGNTASTE_MCP_TOKEN` (hạn 90 ngày) | Cấu hình endpoint `https://designtaste.wtf/api/mcp/` kèm header `Authorization: Bearer` đọc từ `DESIGNTASTE_MCP_TOKEN` (không lưu token trong repo hay chat). |

## Lưu ý

- [Rà hướng dẫn](../../guide/improving-agent-work.md) có thể chỉ dừng ở bước đọc. Thử đầy đủ cần 9 lượt làm cho mỗi việc, chưa tính chấm.

- **Nó làm ngay** những gì dễ hoàn tác, kể cả sửa file. Chỉ muốn nghe ý kiến thì thêm "chưa sửa gì".
- **Nó hỏi trước** khi xóa dữ liệu, cài phần mềm, gửi tin, đăng, đẩy hay gộp code, tiêu tiền, hoặc đổi cài đặt tài khoản.
- Khi thêm skill có sẵn hoặc tạo mới, agent chính [so sánh](../../../.agents/managing-skills.md#testing-for-trusted) 2–3 tình huống có và không có skill. Mỗi bên chạy độc lập trên cùng model nhẹ.
- Khi [sửa skill](../../../.agents/managing-skills.md#changing-a-skill), agent lưu bản cũ rồi so với bản mới trên ba bài. Bản mới phải sửa được lỗi cũ, áp dụng được cho tình huống khác và giữ được hành vi từng chạy đúng.
- Nếu cần biết giao diện nào hợp gu hoặc câu trả lời nào giúp bạn hiểu hơn, agent gom các cặp A/B để bạn xem một lần, giữ kín bên nào dùng skill. Bạn có thể chọn A, B, hòa, cả hai chưa đạt hoặc để sau. Agent chờ bạn đánh giá các cặp này. Khi bản đã thử đạt đủ [điều kiện](../../../.agents/managing-skills.md#final-review), agent đưa lên `trusted` mà không hỏi lại.

## Dấu hiệu chạy đúng

- Đầu câu trả lời có mục tiêu, cách làm và skill sẽ dùng.
- Cuối cùng có bằng chứng, phần chưa kiểm tra, và việc cần bạn quyết.

Dựa trên [`poteto-mode` của Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md), viết lại cho công việc của Johnny.
