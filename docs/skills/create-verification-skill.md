# create-verification-skill

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Tạo cho một dự án **bộ hướng dẫn để agent tự mở và dùng thử app như người thật**. Agent đọc code để biết app chạy thế nào, rồi viết một skill riêng cho dự án đó, tên là `verify-<tên app>`, gồm:

- cách mở app và biết nó đã sẵn sàng
- cách bấm, nhập, hoặc gọi lệnh
- cần chụp hay lưu gì làm bằng chứng
- cách dọn dẹp sau khi thử
- danh sách 3 đến 5 tính năng chính, cách vào và dấu hiệu chạy đúng

Cuối cùng nó phải tự làm theo hướng dẫn một lần từ đầu tới cuối. Sau đó nó làm hỏng từng quy tắc trong một bản sao của app, để chắc rằng bước kiểm tra thật sự báo lỗi. Chưa chạy thử thì chỉ là bản nháp.

## Khi nào dùng

Bạn gõ `/create-verification-skill` trong thư mục dự án, một lần cho mỗi app, khi bạn thấy mình cứ phải tự bấm thử hộ agent. Sau này app đổi thì dùng [maintain-verification-skill](maintain-verification-skill.md).

## Ví dụ

```text
/create-verification-skill
```

Từ đó về sau, khi bạn bảo "thêm nút xuất file và thử trong app", agent đã có sẵn cách mở app, thử nút và chụp ảnh cho bạn xem.

## Cần có sẵn

App phải chạy được trên máy bạn. Nếu chưa chạy được, agent phải sửa hoặc báo rõ chỗ hỏng trước.

## Lưu ý

Nó tạo file ngay trong dự án: `.claude/skills/` cho Claude Code, `.agents/skills/` cho Antigravity và ChatGPT.

Bản gốc: [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md). Đã đổi chỗ lưu cho hợp với hai agent trên.
