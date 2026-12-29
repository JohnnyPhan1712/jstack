# interrogate

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Các phiên kiểm tra riêng tìm cách chứng minh một thay đổi làm sai yêu cầu. Agent chính chạy lại từng ca an toàn, loại nhận xét thiếu bằng chứng và gộp các lỗi cùng nguyên nhân. Kết quả là báo cáo, phần đang được kiểm tra vẫn nguyên vẹn.

## Khi nào dùng

Bạn gọi `/interrogate` trước khi quyết định dùng một thay đổi hoặc một thiết kế. Nếu muốn tạo nhiều phương án rồi ghép thành một bản, dùng [arena](arena.md).

## Ví dụ

```text
/interrogate Kiểm tra nhánh tính tiền. Mã giảm 100% phải cho tổng bằng 0. Chỉ báo lỗi có thể lặp lại, chưa sửa.
```

Bạn nhận được dữ liệu thử, cách chạy lại, tổng thực tế và tổng dự kiến. Hai người cùng tìm ra một lỗi sẽ được ghi nhận trong cùng một mục.

## Cần có sẵn

Cần bản thử riêng và quyền chạy các phiên độc lập. Nếu chỉ tự kiểm tra được, agent phải nói rõ giới hạn đó.

## Lưu ý

Nhiều phiên có thể tăng chi phí. Agent không tự chạy lệnh nguy hiểm để chứng minh lỗi. Trường hợp thiếu dữ liệu hoặc quyền chạy lại được ghi riêng.

## Dấu hiệu chạy đúng

Báo cáo cho biết đang kiểm tra phiên bản nào, lỗi nào đã lặp lại và vì sao một số nhận xét bị loại. Một lần chạy bị chặn chưa đủ để kết luận mọi thứ đều đúng.

Bản gốc của [Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/interrogate/SKILL.md).
