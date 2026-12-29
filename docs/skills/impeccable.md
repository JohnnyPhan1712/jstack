# impeccable

**Ai bắt đầu** · Bạn hoặc agent đều có thể gọi.

## Nó làm gì

Giúp agent thiết kế giao diện như một người làm thiết kế giỏi, thay vì ra kiểu "trang do AI làm". Nó xác định trước màn hình dùng để làm gì, vì mỗi loại cần một cách khác:

| Màn hình để | Ưu tiên |
|---|---|
| Thuyết phục, như trang giới thiệu | Nổi bật, có cá tính |
| Làm việc, như bảng điều khiển | Rõ, nhất quán, nhanh |
| Đọc, như tài liệu | Dễ hiểu, dễ theo dõi |
| Trải nghiệm, như trang trưng bày | Để tác phẩm là chính |

Sau khi sửa, nó chụp màn hình và nhìn lại kết quả thật.

## Khi nào dùng

Bạn gõ `/impeccable`, hoặc agent tự dùng khi việc liên quan tới giao diện. Gõ không kèm gì thì nó gợi ý lệnh hợp với dự án. Vài lệnh hay dùng:

| Lệnh | Để |
|---|---|
| `critique` | Nhận xét và chấm điểm một màn hình |
| `audit` | Kiểm tra kỹ thuật: tốc độ, màn hình nhỏ, người khiếm thị |
| `polish` | Chỉnh lần cuối trước khi đưa ra |
| `clarify` | Sửa chữ trên nút, nhãn và thông báo lỗi |
| `layout` | Sửa khoảng cách và bố cục |
| `quieter`, `bolder` | Làm dịu bớt, hoặc làm nổi bật hơn |

## Ví dụ

```text
/impeccable critique màn hình danh sách công việc
```

Bạn nhận được điểm mạnh, điểm yếu theo mức quan trọng và cách sửa. Muốn sửa thì gọi tiếp `polish` hoặc `layout`.

## Lưu ý

- Nếu có Node.js, agent có thể đối chiếu các con số trên màn hình với yêu cầu ban đầu. Agent vẫn phải kiểm tra những lời hứa như miễn phí đổi lịch hoặc giao hàng tự động.
- **Nó tải một chương trình riêng về máy** ở lần chạy đầu, từ trang phát hành của tác giả, rồi so với mã kiểm tra đi kèm.
- Nó có thể tạo `PRODUCT.md` và `DESIGN.md` trong dự án để nhớ sản phẩm và phong cách.
- Nó có thể gắn một bước tự kiểm tra giao diện vào dự án. Tắt bằng `/impeccable hooks off`.

Bản gốc: [Paul Bakaus](https://github.com/pbakaus/impeccable).
