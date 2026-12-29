# automate-me

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Agent xem lại những lần bạn nhắc cách làm việc và so với quy tắc đang dùng. Nó tách sở thích lâu dài, quy định của riêng dự án và ngoại lệ một lần. Bạn được xem bằng chứng và câu chữ đề xuất trước khi quyết định sửa.

## Khi nào dùng

Dùng khi bạn thường xuyên phải nhắc lại cùng một điều. Nếu vừa kết thúc một phiên và muốn xem skill nào cần chỉnh, dùng [reflect](reflect.md).

## Ví dụ

```text
/automate-me Xem lại cách tôi yêu cầu trình bày bảng so sánh trong dự án này. Đề xuất thay đổi cho Johnny Mode, chưa sửa.
```

Bạn nhận được quy tắc hiện tại, câu đề xuất, những lần nhắc có liên quan và một trường hợp không nên áp dụng. Nếu bằng chứng yếu, agent giải thích vì sao chưa nên thêm quy tắc.

## Cần có sẵn

Agent chỉ xem lịch sử được phép trong đúng thư mục dự án. [Recall](recall.md) giúp xác định chỗ lưu của Claude Code, Codex và Antigravity. Nếu thiếu lịch sử, bạn có thể đưa ví dụ.

## Lưu ý

Mặc định chỉ xét sự kiện có thời gian xác định trong 72 giờ gần nhất. Bạn có thể chỉ rõ khoảng khác. Skill không tự chạy cuối phiên. Bạn duyệt câu chữ trước khi sửa bản nguồn và quyết định riêng việc đồng bộ.

## Dấu hiệu chạy đúng

Yêu cầu viết thật ngắn cho một tin nhắn không tự biến thành quy tắc rút ngắn mọi báo cáo.

Bản gốc của [Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/automate-me/SKILL.md).
