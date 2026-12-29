# tdd

**Ai bắt đầu** · Bạn hoặc agent đều có thể gọi.

## Nó làm gì

Agent viết một phép thử qua đúng chức năng mà người dùng hoặc phần mềm khác gọi. Nó chạy thử để thấy lỗi, sửa vừa đủ rồi chạy lại. Khi lượt đó đã qua, nó mới viết phép thử cho hành vi kế tiếp.

## Khi nào dùng

Bạn gọi `/tdd` để làm tính năng hoặc sửa lỗi theo từng phép thử. Agent cũng có thể tự dùng khi có cách thử gọn và rõ. Agent tự chọn chỗ kiểm tra, nêu phần chưa bao phủ và chỉ hỏi nếu kết quả mong đợi còn mơ hồ.

## Ví dụ

```text
/tdd Mã giảm giá 100% vẫn khiến đơn hàng bị tính một đồng. Giữ nguyên giá của đơn không có mã.
```

Bạn nhận được kết quả trước và sau khi sửa cho đơn có mã, kèm kết quả kiểm tra đơn không có mã.

## Lưu ý

Nếu dự án thiếu môi trường chạy phép thử lâu dài, agent có thể dùng tạm một lệnh hoặc thao tác lặp lại được. Báo cáo phải cho biết chứng cứ còn thiếu. Với lỗi chỉ thấy trên màn hình, cần thử trên ứng dụng thật.

## Dấu hiệu chạy đúng

Phép thử ban đầu phải hỏng vì tính sai tiền. Lỗi thiếu thư viện chưa chứng minh được điều đó. Khi sửa xong, cùng phép thử phải trả về 0 đồng.

Bản gốc của [Matt Pocock](https://github.com/mattpocock/skills/blob/558baad362af1352fb24c7998d758ba15ed8d581/skills/engineering/tdd/SKILL.md) và [cách thử dự phòng của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/skills/tdd/SKILL.md#if-a-failing-test-is-impractical).
