# skill-stocktake

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

**Kiểm kê các skill của agent đang dùng**: cái nào trùng nhau, cũ, hay không còn đáng giữ. Mỗi skill nhận một kết luận kèm lý do: giữ, cải thiện, cập nhật, bỏ, hoặc gộp vào skill khác.

Có hai kiểu chạy. Lần đầu nó xem hết. Các lần sau nó chỉ xem skill vừa đổi, trừ khi bạn thêm `full`.

## Khi nào dùng

Bạn gõ `/skill-stocktake` trong đợt xem lại sáu tháng một lần, hoặc khi thấy có quá nhiều skill. Muốn biết một skill có an toàn không thì dùng [skill-security](skill-security.md).

## Ví dụ

```text
/skill-stocktake full
```

Bạn nhận được một bảng gồm tên skill, kết luận và lý do, rồi từng đề xuất để bạn duyệt.

## Cần có sẵn

Bash, Node.js, `jq`, và agent phải được phép gọi agent phụ.

## Lưu ý

- Xem hết mất khoảng 20 đến 30 phút theo tác giả, và tốn nhiều token.
- Nó không tự xóa. Bỏ hay gộp skill nào cũng phải hỏi bạn.
- Mỗi lần chỉ xem một agent. Claude Code, Antigravity, ChatGPT và Codex lưu kết quả riêng.

Bản gốc: [ECC](https://github.com/affaan-m/ECC/blob/main/skills/skill-stocktake/SKILL.md). Đã sửa để chạy trên Windows.
