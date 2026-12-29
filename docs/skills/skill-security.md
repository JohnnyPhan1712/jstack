# skill-security

**Ai bắt đầu** · Bạn hoặc agent đều có thể gọi.

## Nó làm gì

Trả lời câu hỏi "**skill này cài có an toàn không?**" qua hai bước:

1. Một chương trình quét tìm dấu hiệu nguy hiểm, như lấy mật khẩu, gửi dữ liệu ra ngoài, tải code về chạy, và cho điểm rủi ro từ 0 đến 100.
2. Agent mở từng chỗ bị báo, đọc skill, và so **điều nó hứa** với **điều nó thật sự làm**.

Kết luận là một trong ba: có vẻ an toàn, cần tự xem lại, hoặc đừng cài.

## Khi nào dùng

Trước khi cài bất kỳ skill hay plugin nào của người khác, và trước khi lấy bản mới. Bạn gõ `/skill-security`, hoặc agent tự dùng khi bạn hỏi về độ an toàn.

## Ví dụ

```text
/skill-security Kiểm tra skill trong thư mục Downloads/pdf-helper giúp tôi.
```

Bạn nhận được kết luận, lý do quan trọng nhất, và từng chỗ đáng ngờ kèm file và dòng.

Phần [đối chiếu nhật ký](../../skills/skill-security/SKILL.md#5-report) cho biết file nào đã đọc hết, chỉ đọc một phần, mở lỗi hoặc chỉ xuất hiện trong bản tóm tắt. Nếu thiếu bằng chứng, agent phải nói rõ phần còn thiếu và chưa được kết luận có thể cài. Công cụ đối chiếu dựa vào danh sách và nhật ký được cung cấp, nên vẫn cần kiểm tra lại bản ghi gốc.

## Cần có sẵn

Python. Chương trình quét chạy ngay trên máy, không cần mạng.

## Lưu ý

- **Điểm cao chưa chắc là xấu.** Skill bình thường có nhiều script cũng có thể bị 100 điểm, nên phải đọc phần giải thích.
- **Điểm thấp chưa chắc là an toàn.** Nó chỉ đọc chứ không chạy thử, và có thể bỏ sót phần bị giấu kỹ hoặc không viết bằng tiếng Anh.

Bản gốc: [Superagent](https://github.com/superagent-ai/skills/tree/main/skills/skill-security).
