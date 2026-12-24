# blast-radius

## Nó làm gì

Trước khi đưa một thay đổi lên, nó tìm xem thay đổi đó **có thể làm hỏng chỗ nào khác**. Nó không dừng ở danh sách những nơi gọi tới đoạn code vừa sửa. Nó tìm điều quan trọng nhất khiến thay đổi này an toàn, rồi **chạy code thật để chứng minh** điều đó. Không chứng minh được thì nó phải ghi rõ là chưa chứng minh.

## Khi nào dùng

Bạn gõ `/blast-radius` khi một thay đổi nhỏ nhưng nằm ở chỗ nhiều nơi dùng chung, hoặc khi bạn thấy chưa yên tâm trước lúc gộp code.

Muốn hiểu code đang chạy thế nào thì dùng [how](../learning/how.md).

## Ví dụ

```text
/blast-radius Nhánh này đổi cách tính ngày hết hạn. Có thể làm hỏng gì không?
```

Bạn nhận được: thay đổi này làm gì, điều khiến nó an toàn kèm bằng chứng, các rủi ro thật, những chỗ đã kiểm tra và không sao, và việc nên thử trước khi gộp.

## Lưu ý

Với thay đổi lớn, nó có thể đề nghị nhờ thêm một agent khác xem lại. Cách đó tốn hơn, bạn quyết.

Bản gốc: [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/blast-radius/SKILL.md). Đã đổi: không chạy nhiều model cùng lúc.
