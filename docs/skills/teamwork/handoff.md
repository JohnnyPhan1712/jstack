# handoff

## Nó làm gì

Gói cuộc trò chuyện này thành **một file bàn giao** để một agent mới làm tiếp mà không cần đọc lại từ đầu. File ghi giờ viết, nhắc agent sau kiểm tra lại trạng thái thật, gợi ý skill nên dùng, và bỏ đi mật khẩu hay thông tin riêng tư.

## Khi nào dùng

Bạn gõ `/handoff` khi cuộc trò chuyện đã quá dài, hoặc muốn chuyển việc sang phiên hay công cụ khác. Nên nói phiên sau sẽ làm gì để file tập trung vào đó.

## Ví dụ

```text
/handoff Phiên sau chỉ làm phần gửi email nhắc việc.
```

Rồi trong phiên mới, bạn dán đường dẫn agent đưa:

```text
Đọc file <đường dẫn> rồi làm tiếp. Kiểm tra lại trạng thái thật trước.
```

## Lưu ý

File nằm trong thư mục tạm của máy, nên có thể bị dọn mất. Hãy dùng sớm, hoặc chép ra chỗ khác nếu muốn giữ.

Bản gốc: [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md).
