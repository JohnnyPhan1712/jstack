# grilling

**Ai bắt đầu** · Bạn hoặc agent đều có thể gọi.

## Nó làm gì

Phỏng vấn bạn về một kế hoạch, quyết định hay ý tưởng **cho tới khi không còn chỗ nào mơ hồ**. Nó hỏi theo từng vòng:

- mỗi vòng chỉ hỏi những câu trả lời được ngay, câu nào phụ thuộc câu khác thì để vòng sau
- câu nào cũng kèm câu trả lời nó đề xuất, bạn đồng ý thì chỉ cần gõ "ok"
- thứ gì tự tra được thì nó tự tra, chỉ hỏi bạn những điều bạn phải quyết

Hỏi xong nó dừng lại. Nó chỉ bắt tay làm khi bạn xác nhận hai bên đã hiểu giống nhau.

## Khi nào dùng

Bạn gõ `/grilling` trước một việc lớn hoặc khó đổi lại về sau. Agent cũng được tự dùng khi bạn nhờ nó hỏi vặn hay tìm chỗ hổng của một ý tưởng.

Câu trả lời nằm ở người khác thì dùng [to-questionnaire](to-questionnaire.md). Chỉ muốn viết lại một yêu cầu cho tốt hơn thì dùng [sharpen](sharpen.md).

## Ví dụ

```text
/grilling Tôi muốn mở lớp dạy phân tích dữ liệu online, 8 buổi, bắt đầu tháng 3.
```

Bạn nhận được vòng đầu vài câu, ví dụ dạy cho ai và học xong họ làm được gì, mỗi câu có sẵn một đề xuất.

## Lưu ý

Một kế hoạch lớn có thể mất nhiều vòng. Muốn dừng sớm thì bảo nó chốt phần còn lại theo đề xuất.

Bản gốc: [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md). Đã đổi: agent tự tra thông tin, không bắt buộc gọi thêm agent khác.
