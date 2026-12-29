# retro

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Nhìn lại một phiên làm việc và tìm xem **phải sửa gì trong dự án** để lần sau agent không vấp lại. Nó xem những chỗ như:

- lỗi nào nên để máy tự chặn, thay vì viết thêm lời nhắc
- lệnh kiểm tra nào đã có mà không ai chạy
- thông tin nào agent phải tìm quá lâu
- câu nào trong `AGENTS.md` không có tác dụng

Nó đưa bạn danh sách đề xuất, việc nặng nhất đứng đầu. Bạn chọn cái nào thì nó mới sửa cái đó.

## Khi nào dùng

Bạn gõ `/retro` ở cuối một phiên viết code mà agent mắc lỗi đáng ra tránh được, nhất là lỗi bạn đã nhắc rồi. Phiên trơn tru thì không cần.

## Ví dụ

```text
/retro
```

Nó xem lại phiên hiện tại. Muốn xem phiên khác thì nói rõ:

```text
/retro Xem lại phiên hôm qua làm phần tính phí trễ hạn.
```

## Lưu ý

Nó dùng thêm skill [writing-for-agents](writing-for-agents.md). Nếu nó thêm kiểm tra tự chạy trước mỗi commit, hãy hỏi lệnh bật trên máy khác, vì phần này không tự theo repo.

Bản gốc: [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md). Đã đổi: chỉ rõ chỗ để skill đi kèm.
