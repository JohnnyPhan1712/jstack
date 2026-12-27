# recall

## Nó làm gì

Nhắc lại **công việc gần đây của bạn đang ở đâu**. Agent đọc các cuộc trò chuyện cũ của dự án (mặc định 3 ngày gần nhất, tính lùi đúng 72 giờ), xem thêm lịch sử code và các nguồn liên quan, rồi so với trạng thái thật lúc này. Kết quả gồm:

- tóm tắt nhiều nhất 5 ý
- từng việc kèm trạng thái: đã gộp, đang làm, chưa bắt đầu...
- vấn đề hay lặp lại
- một việc nên làm tiếp

## Khi nào dùng

Bạn gõ `/recall` khi quay lại dự án và quên mình đang làm gì.

- Chỉ vắng mặt trong cuộc trò chuyện này: [ketchup](ketchup.md)
- Muốn làm tiếp một việc cụ thể ở phiên mới thì dùng [pick-up trong johnny-mode](../skill-tools/johnny-mode.md#làm-tiếp-việc-cũ).

## Ví dụ

```text
/recall phần thông báo
```

## Cần có sẵn

Git. Muốn xem được pull request thì cần thêm `gh`.

## Lưu ý

Giới hạn áp dụng cho từng thao tác. Dù bạn vừa mở lại một phiên cũ, agent vẫn bỏ qua những thao tác quá hạn. Bạn có thể yêu cầu rõ một khoảng thời gian khác.

Nó đọc lịch sử trò chuyện trên máy bạn, và chỉ của dự án đang mở, trừ khi bạn yêu cầu khác.

Bản gốc: [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/recall/SKILL.md). Đã đổi để đọc lịch sử của Claude Code, Antigravity và ChatGPT. Với ChatGPT, nó chỉ đọc được các cuộc trò chuyện lưu trên máy (Codex và app máy tính), không đọc được chat trên web.
