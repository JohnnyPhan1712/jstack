# delegate

## Nó làm gì

Agent bạn đang chat giữ phần lên kế hoạch và kiểm tra, còn phần làm nhiều thì **giao cho Codex hoặc Antigravity**. Mục đích là đỡ tốn quota của Claude Code.

Trước khi giao, nó tự xét có đáng không. Việc nhỏ, khó mô tả hoặc khó kiểm tra thì nó tự làm, vì viết đề bài và kiểm tra lại cũng tốn quota. Giao xong mà kết quả sai thì chỉ chạy lại tối đa một lần, sau đó nó tự làm nốt.

Việc chỉ được giao xuống dưới, và agent nhận việc không được giao tiếp:

| Bạn chat ở | Giao được cho |
|---|---|
| Claude Code | Codex, Antigravity |
| Codex | Antigravity |
| Antigravity | Không ai, tự làm |

## Khi nào dùng

Chỉ chạy khi bạn gõ `/delegate`. Hợp với việc nhiều file, việc lặp lại, tạo ảnh, sửa lỗi khó hoặc nhờ một agent khác xem lại.

## Ví dụ

```text
/delegate Viết test cho mọi hàm trong thư mục utils. Xong nghĩa là chạy npm test không lỗi.
```

Bạn nhận được file đã sửa, kết quả test do agent chính tự chạy lại, và phần nào do ai làm.

## Cần có sẵn

- Node.js 20 trở lên.
- Codex CLI (`codex`) và Antigravity CLI (`agy`), đã đăng nhập. Thiếu một bên thì vẫn dùng được bên còn lại cho những việc bên đó nhận.

## Lưu ý

- **Nội dung dự án được gửi cho OpenAI hoặc Google.** Gọi `/delegate` nghĩa là bạn đồng ý cho việc đó. Theo [điều khoản Antigravity](https://antigravity.google/terms), Google có thể dùng nội dung để cải thiện sản phẩm, trừ khi bạn tắt. Không muốn gửi dự án nào thì ghi rõ trong `AGENTS.md` của dự án đó.
- Agent nhận việc được dặn không mở file mật khẩu, không commit và không cài đặt. Đây là lời dặn, không phải khóa cứng.
- Gọi từ Codex thì Codex có thể xin bạn cho chạy ngoài vùng an toàn, vì ở trong đó Antigravity không đọc được đăng nhập.
- Muốn đổi model hoặc mức suy nghĩ thì sửa [`routes.json`](../../../skills/trial/delegate/routes.json).

## Dấu hiệu chạy đúng

- Nó nói phần nào được giao, phần nào tự làm và vì sao.
- Nó tự chạy lại bước kiểm tra, không chỉ chép lời báo xong.
- Cuối cùng có tên agent và model đã làm từng phần.

Bản gốc: [claude-code-delegate](https://github.com/shauryaaojha/claude-code-delegate/blob/main/skills/delegate/SKILL.md).
