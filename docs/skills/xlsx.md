# xlsx

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Giúp agent tạo, đọc, sửa và làm sạch bảng tính. Ba điều nó bắt agent giữ:

- **Dùng công thức, không ghi sẵn kết quả**, để khi bạn đổi số thì bảng tự tính lại.
- **Không còn ô nào báo lỗi.** Agent cho tính lại cả file rồi mới đưa cho bạn.
- **Ghi rõ giả định và nguồn** của những con số nhập tay.

Khi sửa file có sẵn, nó theo đúng kiểu của file đó và không đụng vào công thức cũ.

## Khi nào dùng

Bạn gõ `/xlsx` khi cần làm việc với `.xlsx`, `.xlsm`, `.csv` hay `.tsv`. Claude Code và ChatGPT trên máy tính đã có sẵn skill cho cùng việc này và tự dùng nó, nên bản này có ích nhất trong Antigravity.

## Ví dụ

```text
/xlsx File chi tiêu này lộn xộn: ngày ghi nhiều kiểu, có dòng trùng. Làm sạch rồi thêm một sheet tổng theo tháng.
```

Bạn nhận được file đã làm sạch, một sheet tổng dùng công thức, và danh sách những dòng đã bỏ.

## Cần có sẵn

LibreOffice để tính công thức, và các gói `openpyxl`, `pandas`, `markitdown` cho Python.

## Lưu ý

- Không báo lỗi chưa có nghĩa là số đúng. Công thức cộng thiếu một dòng vẫn chạy bình thường, nên hãy tự kiểm tra vài số.
- Vài hàm mới của Excel, như `XLOOKUP` và `FILTER`, được thay bằng cách cũ hơn vì LibreOffice không tính được.

Bản gốc: [Anthropic](https://github.com/anthropics/skills/tree/main/skills/xlsx). Đã sửa để chạy trên Windows.
