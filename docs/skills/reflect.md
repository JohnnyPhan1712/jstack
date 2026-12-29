# reflect

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Agent xem lại phiên vừa làm, tìm chỗ thiếu trong hướng dẫn của một skill và đọc lại bản nguồn trước khi đề xuất sửa. Một lỗi lặp lại mà máy có thể phát hiện được chuyển sang danh sách việc cần kiểm tra tự động.

## Khi nào dùng

Dùng khi bạn phải nhắc một bước quan trọng trong phiên này. Nếu nghi vấn đề nằm ở công cụ, cách bố trí dự án hoặc môi trường làm việc, xem [retro](retro.md).

## Ví dụ

```text
/reflect Xem lại vì sao agent đã kiểm tra bản nháp mà bỏ qua tệp cuối. Chưa sửa skill.
```

Bạn nhận được ba nhóm. **Accepted** là đề xuất đáng xem, **Rejected** nêu lý do loại và **Backlog** ghi việc cần làm thêm. Đề xuất trong nhóm đầu vẫn chờ bạn duyệt.

## Cần có sẵn

Mặc định agent chỉ đọc phiên hiện tại. Khi bạn yêu cầu xem nhiều phiên, agent dùng hướng dẫn của [recall](recall.md) nếu có và nói rõ phần lịch sử còn thiếu.

## Lưu ý

Skill không tự chạy khi kết thúc phiên. Nó chỉ sửa bản nguồn sau khi bạn duyệt, không tự sửa bản đã cài. Việc ghi lên nơi theo dõi công việc tuân theo quyền của dự án.

## Dấu hiệu chạy đúng

Nếu hướng dẫn đã ghi rõ phải mở tệp cuối cùng nhưng agent bỏ sót hai lần, bạn thấy đề xuất bổ sung bước kiểm tra thay vì thêm một lời nhắc trùng.

Bản gốc của [Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/reflect/SKILL.md).
