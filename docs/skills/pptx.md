# pptx

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Giúp agent tạo, đọc và sửa file PowerPoint. Ngoài phần kỹ thuật, nó còn hướng dẫn cách dẫn dắt nội dung, chọn màu, cỡ chữ và khoảng cách. Biểu đồ là biểu đồ thật của PowerPoint, nên bạn sửa số được.

Trước khi đưa cho bạn, agent phải kiểm tra ba thứ: nội dung, file có hỏng không, và hình từng slide.

## Khi nào dùng

Bạn gõ `/pptx` khi cần file PowerPoint. Claude Code và ChatGPT trên máy tính đã có sẵn skill cho cùng việc này và tự dùng nó, nên bản này có ích nhất trong Antigravity.

## Ví dụ

```text
/pptx Làm 6 slide từ báo cáo này cho buổi họp với quản lý. Slide đầu nói ngay quyết định cần duyệt. Dùng mẫu của công ty tôi gửi kèm.
```

Bạn nhận được file `.pptx` theo đúng mẫu, đã được xem lại từng slide.

## Cần có sẵn

LibreOffice, `pdftoppm`, gói `pptxgenjs` cho Node, và các gói `markitdown`, `python-pptx`, `Pillow`, `lxml`, `defusedxml` cho Python. Muốn có icon thì thêm `react-icons` và `sharp` cho Node.

Bản gốc: [Anthropic](https://github.com/anthropics/skills/tree/main/skills/pptx). Đã sửa để chạy trên Windows.
