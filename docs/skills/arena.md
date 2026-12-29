# arena

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Nhiều phiên nhận cùng một đề bài và làm riêng. Agent kiểm tra từng bản, đối chiếu với một người chấm độc lập khi có thể, rồi ghép những điểm tốt vào một bản dùng được. Bản ghép cũng phải qua kiểm tra.

## Khi nào dùng

Bạn gọi `/arena` khi muốn so sánh nhiều cách làm cho cùng một kết quả. Nếu chỉ muốn tìm lỗi, hãy yêu cầu kiểm tra mà không làm thêm bản mới.

## Ví dụ

```text
/arena So sánh hai cách nhập tiền Việt. Cả 50000 và 50.000 đều phải lưu thành năm mươi nghìn đồng. Giữ nguyên dữ liệu cũ.
```

Bạn nhận được bảng kiểm tra từng cách và kết quả chạy lại sau khi ghép. Nếu cần chọn theo sở thích, bạn xem các bản ẩn danh trước và có thể chọn hòa hoặc không chọn bản nào.

## Cần có sẵn

Ít nhất hai phiên làm việc tách biệt và quyền dùng agent phụ. Nếu nền tảng thiếu khả năng này, agent báo giới hạn.

## Lưu ý

Nhiều phiên tốn thêm lượt sử dụng. Agent cần được phép trước khi phát sinh chi phí đáng kể hoặc đổi nhà cung cấp. Nếu thiếu phiên chấm độc lập, kết quả được ghi là tự kiểm tra.

## Dấu hiệu chạy đúng

Bản ngắn hơn nhưng lưu sai số tiền bị loại. Bạn thấy kết quả chạy trên bản ghép cuối cùng.

Bản gốc của [Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/arena/SKILL.md).
