# find-skills

## Nó làm gì

Tìm và đề xuất skill **gọn trong một nhịp**. Agent tìm trên [skills.sh](https://skills.sh/) trước; nếu ít kết quả mạnh thì tìm thêm trên GitHub (và Marketplace khi chạy trên Antigravity).

Thay vì chỉ nhìn tên và lượt cài, nó **tự mở đọc `SKILL.md` của 1–3 ứng viên sáng giá nhất**, đối chiếu với `SCOPE.md`, `rejected.md`, các skill đã có, thứ cần cài thêm (`needs`) và giấy phép, rồi đề xuất một lần kèm chốt: **Cần**, **Không cần** hoặc **Cần thử**.

## Khi nào dùng

Bạn hỏi "có skill nào để làm X không?", hoặc gõ `/find-skills`. Agent cũng có thể tự dùng.

## Ví dụ

```text
Có skill nào giúp viết ghi chú phát hành từ lịch sử git không?
```

Bạn nhận được 1–3 ứng viên đã đọc kỹ nội dung, biết rõ nó cần gì, có trùng skill nào trong jstack không, và kết luận Cần / Không cần / Cần thử.

## Cần có sẵn

Node và internet, vì nó chạy `npx skills find`.

## Lưu ý

- **Nó không cài gì cả.** Skill bạn chọn sẽ đi qua các bước nhận skill của jstack: kiểm tra an toàn, chạy thử nếu trùng việc, rồi bạn gật đầu mới chép vào.
- Nhiều lượt cài không có nghĩa là an toàn. Hãy dùng [skill-security](skill-security.md) trước khi tin.

Bản gốc: [Vercel](https://github.com/vercel-labs/skills/tree/main/skills/find-skills). Đã sửa để tìm thêm nguồn khi cần, tự đọc và đối chiếu trước khi đề xuất, và bỏ bước cài thẳng vào agent.
