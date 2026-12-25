# johnny-mode

## Nó làm gì

Lệnh chính của jstack. Bạn đưa mục tiêu, nó **chọn cách làm và skill phù hợp, làm luôn, rồi cho xem bằng chứng**. Bạn không cần nhớ tên các skill khác.

Nó mở đầu bằng vài dòng: nó hiểu mục tiêu là gì, sẽ làm theo cách nào, dùng skill nào. Rồi nó bắt đầu, không chờ bạn trả lời. Có chín cách làm sẵn:

| Bạn muốn | Cách làm |
|---|---|
| Hiểu một thứ, tìm câu trả lời | investigate |
| Lập kế hoạch | plan |
| Thêm hoặc đổi tính năng | feature |
| Sửa lỗi | bug-fix |
| Thử vài ý tưởng để chọn | prototype |
| Tìm kết luận từ dữ liệu | data |
| Làm tài liệu, slide, bảng tính | document |
| Làm tiếp việc cũ, hoặc bàn giao | pick-up |
| Tìm, kiểm tra hay thử một skill | skills |

## Khi nào dùng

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

- **Nó làm ngay** những gì dễ hoàn tác, kể cả sửa file. Chỉ muốn nghe ý kiến thì thêm "chưa sửa gì".
- **Nó hỏi trước** khi xóa dữ liệu, cài phần mềm, gửi tin, đăng, đẩy hay gộp code, tiêu tiền, hoặc đổi cài đặt tài khoản.
- Khi dùng bản liên kết với jstack, agent [ghi nhận những lần dùng thử](../../../.agents/managing-skills.md#testing-for-trusted) ngay trong công việc. Agent tự kiểm tra phần kỹ thuật, giữ kín tên các phương án khi cần bạn chọn theo gu và gom phần cần bạn quyết vào cuối đợt. Chỉ Johnny quyết định chuyển skill sang `trusted`.

## Dấu hiệu chạy đúng

- Đầu câu trả lời có mục tiêu, cách làm và skill sẽ dùng.
- Cuối cùng có bằng chứng, phần chưa kiểm tra, và việc cần bạn quyết.

Dựa trên [`poteto-mode` của Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md), viết lại cho công việc của Johnny.
