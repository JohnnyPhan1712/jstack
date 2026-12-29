# codebase-design

**Ai bắt đầu** · Bạn hoặc agent đều có thể gọi.

## Nó làm gì

Cho agent một bộ khái niệm để **chia code thành những phần dễ dùng và dễ thử**. Ý chính: một phần tốt làm được nhiều việc mà người gọi chỉ cần biết rất ít về nó.

Cách thử nhanh: tưởng tượng xóa phần đó đi. Nếu mọi thứ gọn hơn thì nó thừa. Nếu sự phức tạp tràn ra nhiều chỗ khác thì nó đáng giữ.

## Khi nào dùng

Khi bạn thêm một phần mới, hoặc thấy một phần quá khó gọi và khó viết test. Agent cũng được tự dùng lúc thiết kế. Muốn phác hai cách rồi chọn trước khi viết code thì dùng [architect](architect.md).

## Ví dụ

```text
/codebase-design Phần tính lương đang có 9 hàm, chỗ nào gọi cũng phải nhớ thứ tự. Nên chia lại ra sao?
```

## Lưu ý

Nó dùng nhiều từ chuyên môn như "module" và "seam". Chưa quen thì bảo nó giải thích kèm ví dụ trong code của bạn.

Bản gốc: [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md).
