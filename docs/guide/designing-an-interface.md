# 04 · Chọn giải pháp và giao mẫu

Việc nhỏ, rõ và dễ hoàn tác có thể làm ngay. Với thay đổi khó đảo ngược, yêu cầu [kế hoạch](../../skills/johnny-mode/playbooks/plan.md) có kết quả quan sát được cho mỗi phần. Nếu còn phân vân, dùng [bản thử](../../skills/johnny-mode/playbooks/prototype.md) để trả lời một câu hỏi.

> Mỗi khách được một mã giảm giá. Đổi trả có hoàn mã không? Hãy lập hai cách xử lý và chỉ ra đơn nào đổi kết quả. Chưa viết mã.

Câu trả lời cần cho thấy tác động lên đơn hàng và phần phải do bạn quyết. [Domain Modeling](../skills/domain-modeling.md) giúp thống nhất nghĩa của “hoàn mã”. [Architect](../skills/architect.md) so sánh nơi đặt quy tắc và [Codebase Design](../skills/codebase-design.md) giúp các nơi gọi dùng chung cách tính.

## Giao đúng phần bạn chọn

| Bạn có | Nêu rõ phần muốn giữ |
|---|---|
| Mã hoặc ID của thành phần | Hành vi nút, trạng thái và cách xử lý bàn phím |
| Ảnh ở kích thước xác định | Bố cục, tỷ lệ, kiểu chữ và thứ tự ưu tiên |
| Video | Hướng, thời điểm, tốc độ chuyển động |
| `DESIGN.md` | Quy ước dùng chung giữa các màn hình |
| Đường dẫn | Bối cảnh và vị trí mẫu. Gửi thêm ảnh nếu nguồn thay đổi theo tài khoản. |

> Giữ danh sách và cỡ chữ như ảnh. Khi nhấn một dòng, mở bảng chi tiết như video. Chỉ đổi màu theo dự án. Thử một màn hình trước khi nhân rộng.

[Feature](../../skills/johnny-mode/playbooks/feature.md#screen-design) giữ hệ thống có sẵn hoặc mẫu đã chọn. Thiếu tài nguyên thì nêu rõ phần thay thế. Nếu sản phẩm mới chưa rõ phong cách, xem hai hoặc ba hướng khác nhau trong cùng một bản chuyển qua lại, rồi chọn. Khi đã giao agent tự chọn hoặc chỉ sửa nhỏ, agent có thể dựng ngay. Trước khi áp dụng cho nhiều màn hình, duyệt một màn hình và tương tác chính.

## Tìm mẫu khi còn thiếu

Bạn có thể chọn bố cục ở [Inspo](https://github.com/Nutlope/inspo), xem phong cách ở [Refero](https://styles.refero.design/), tìm phông và bảng màu tại [DesignTaste](https://designtaste.wtf/fonts/). [Lucian](../skills/lucian-uxui.md) giúp tra một thành phần hoặc hiệu ứng cụ thể. Dùng [Impeccable](../skills/impeccable.md) để rà thứ bậc thông tin của màn hình đã dựng. Các công cụ này đều tùy chọn. Kiểm tra quyền dùng lại từng tài nguyên.

## Trước khi bạn duyệt

Thử thao tác chính trên màn hình rộng và hẹp, cả bàn phím, nhập sai và sửa lần hai. So ảnh cùng dữ liệu, kích thước và trạng thái, chụp lặp để nhận diện nhiễu. Giữ nguyên ảnh gốc. Nếu yêu cầu khớp tuyệt đối, mọi chênh lệch chưa giải thích đều cần xử lý. Xem [cách đối chiếu](../../skills/johnny-mode/playbooks/feature.md#visual-parity).

## Hiệu ứng

Dùng chuyển động để chỉ ra điều vừa thay đổi. Hạn chế hiệu ứng khi người dùng cần tập trung. Trang giới thiệu có thể chọn một dấu hiệu nhận diện như màu hoặc kiểu chữ và lặp lại nhất quán.

---

Có thể làm theo ví dụ mà không cài skill. [Xem các skill đang thử nghiệm](../../README.md#skills). Tham khảo [chương 4 của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/docs/guide/04-design.md).

[← Chương trước](understand.md) · [Mục lục](README.md) · [Chương sau →](build-and-clean.md)
