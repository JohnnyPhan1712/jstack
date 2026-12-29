# setup-issues

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Tạo cho một dự án **một chỗ duy nhất để ghi việc còn dở**, rồi dặn agent cách dùng chỗ đó. Mỗi việc là một **issue**: một trang riêng có tiêu đề, nội dung, nhãn và nút đóng khi xong.

Nó làm ba thứ:

- viết một file luật ngắn cho agent: cách tạo, đọc, bàn và đóng issue
- thêm một dòng dẫn tới file đó trong `AGENTS.md` hoặc `CLAUDE.md`
- tạo 5 nhãn cho biết **ai làm bước tiếp theo**

| Nhãn | Nghĩa |
|---|---|
| `needs-triage` | Chủ dự án cần xem |
| `needs-info` | Đang chờ người gửi nói thêm |
| `ready-for-agent` | Đã đủ thông tin, agent làm được ngay |
| `ready-for-human` | Cần người quyết hoặc tự làm |
| `wontfix` | Sẽ không làm |

## Khi nào dùng

Bạn gõ `/setup-issues` **một lần cho mỗi dự án**, khi việc dở bắt đầu nằm rải rác hoặc nhiều agent cùng làm. Sau đó chỉ cần nói bình thường, ví dụ "còn việc gì agent làm được ngay?".

Mỗi dự án có danh sách việc riêng. Ví dụ, dự án A có thể dùng GitHub Issues, còn dự án B lưu việc trong file Markdown. Thiết lập A không tự áp dụng cho B. Trong cùng dự án, chỉ cần chạy lại khi đổi nơi quản lý việc.

Để làm tiếp việc đang dở ở phiên mới, dùng [pick-up trong johnny-mode](johnny-mode.md#làm-tiếp-việc-cũ).

## Ví dụ

```text
/setup-issues Dự án này để việc ở GitHub. Chuyển luôn các việc trong TODO.md.
```

Agent xem dự án rồi đưa bản nháp để bạn duyệt. Bản nháp ghi riêng nơi đặt quy tắc cho agent và nơi lưu issue. Nếu bạn muốn chuyển việc cũ, agent chỉ đề xuất việc chưa xong và chỉ ra nguồn của từng việc.

## Cần có sẵn

- Để việc ở GitHub: dự án đã có trên GitHub, máy đã cài và đăng nhập công cụ `gh`.
- Để việc ở GitLab: tương tự, với công cụ `glab`.
- Để việc bằng file trên máy: không cần gì.

## Lưu ý

- Ai mở được dự án đều đọc được issue. Khi bạn công khai dự án, **issue cũng công khai theo**.
- Nó tạo nhãn và issue trên mạng, nên phải hỏi bạn trước.

## Dấu hiệu chạy đúng

- Mở phiên mới và hỏi "còn việc gì chưa làm?", agent đọc danh sách issue mà không cần bạn chỉ chỗ.
- Mỗi issue đang mở có đúng một nhãn trong bảng trên.

Bản gốc: [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md), tên gốc là `setup-matt-pocock-skills`. Đã đổi: chỉ giữ phần issue, luôn có đủ 5 nhãn, viết một file luật thay vì ba, và chuyển được danh sách việc cũ.
