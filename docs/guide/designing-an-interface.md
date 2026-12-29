# Thiết kế giao diện

Chốt vẻ ngoài trước khi dựng bản chính. Bạn không cần rành thiết kế: có thể mô tả mục tiêu rồi để agent tự tìm mẫu và dựng bản xem trước cho bạn chọn, hoặc tự chỉ ra một mẫu bạn thích. Các bước dưới đây là cách làm của chúng tôi, trừ chỗ có link nguồn.

## Chọn nguồn mẫu ở đâu

| Cần làm gì | Xem ở | Miễn phí và cách agent dùng |
|---|---|---|
| Phong cách và bố cục cả trang web *(nguồn chính)* | [InspoMCP](https://inspomcp.dev/screens) | Miễn phí, không cần tài khoản ([giấy phép MIT](https://github.com/Nutlope/inspo)). Tải `DESIGN.md` trên web hoặc cắm MCP `inspo` để agent tự tra bố cục và thông số. |
| Phong cách màu, chữ của hãng lớn *(dự phòng)* | [Refero Styles](https://styles.refero.design/) | Miễn phí, không cần tài khoản ở trang con `styles.` (tải `DESIGN.md`). Trang chính `refero.design` giới hạn kho màn hình miễn phí. |
| Từng món tương tác và hiệu ứng | [Lucian UX/UI Prompt](https://lucianlabs.dev/en/uxui-prompt/) | Miễn phí, [giấy phép MIT](https://github.com/Seokwoooo/lucian-uxui-prompt). Chép lời nhắc kèm code trên web, hoặc dùng [lucian-uxui](../skills/lucian-uxui.md) để agent tra thành phần. |
| Font có giấy phép rõ và bảng màu chuẩn tương phản *(phụ trợ)* | [DesignTaste](https://designtaste.wtf/fonts/) | Miễn phí ([giấy phép MIT](https://github.com/ethanplusai/designtaste)). Xem trực tiếp không cần tài khoản, hoặc cắm MCP kèm token đăng nhập GitHub. |

- **Bản quyền khi tham khảo:** các kho mẫu đều dùng để học bố cục, tỉ lệ chữ và màu sắc, **không** kèm quyền dùng lại ảnh, logo, chữ viết hay phông chữ có bản quyền của hãng khác (ví dụ [điều khoản Refero](https://doc.refero.design/legal/terms-of-use) và ghi chú trên [InspoMCP](https://inspomcp.dev/about)).
- **Lucian UX/UI Prompt:** mã thành phần dùng giấy phép MIT, được dùng và sửa miễn phí nếu giữ dòng ghi chú bản quyền ở đầu file.

## Từ ý tưởng tới trang thật

### Cách 1: Chưa chọn mẫu sẵn (để agent đề xuất trước)

1. **Nói rõ sản phẩm và cảm giác muốn có:** ai dùng, họ cần làm gì đầu tiên, và kiểu cảm giác nào là "sai ý".
2. **Để agent tự tìm tham khảo và đưa hai hoặc ba hướng khác hẳn nhau** (dùng nội dung thật hoặc mẫu gắn nhãn rõ). Bạn chỉ cần nhìn và chọn một lần trước khi dựng bản thật.
3. **Xem các bản đã được [thử trực tiếp](#trước-khi-bạn-duyệt)** rồi chọn theo cảm giác và cách dùng.
4. **Ưng rồi thì lưu phong cách vào `DESIGN.md`** của dự án, từ trang đã dựng xong. Các trang sau làm theo file đó.

### Cách 2: Đã chọn sẵn một mẫu

1. **Chọn một mẫu chính.** Mẫu khác chỉ góp đúng một điểm (như một hiệu ứng hoặc bảng giá), và nói rõ điểm nào. Trộn nhiều mẫu ngang nhau thì trang dễ rời rạc.
2. **Bảo agent nói lại nó sẽ lấy gì từ mẫu:** màu, chữ, bố cục, và thứ người xem thấy đầu tiên. Bạn gật đầu rồi nó mới làm.
3. **Xem bản đã được [thử trực tiếp](#trước-khi-bạn-duyệt)** rồi lưu lại vào `DESIGN.md` khi đã ưng.

```text
Làm trang chủ cho web học tiếng Anh, để người mới bấm vào học thử.
Tôi chưa chọn mẫu sẵn: hãy tự tìm tham khảo phù hợp, đề xuất 2 đến 3 hướng khác hẳn nhau rồi chờ tôi chọn một hướng trước khi dựng bản thật.
Xong nghĩa là trang mở được trên máy tính và điện thoại. Cho tôi xem ảnh cả hai.
```

## Trước khi bạn duyệt

Agent [thử việc chính trong trang đang chạy](checking-the-result.md) ở cả chiều rộng máy tính và điện thoại. Ví dụ, khi chạm vào một câu sai, phần nhận xét phải hiện ngay trong tầm nhìn. Agent thử cả bàn phím, nhập sai, sửa lần hai và đặt lại nếu có, rồi kiểm tra lỗi trình duyệt và tràn ngang.

Bạn nhận ảnh hoặc bản chạy được, kèm phần chưa kiểm tra. Khi so sánh theo gu, agent ẩn tên công cụ, giữ bản gốc để chấm và ghi rõ bản nào đã sửa. Bạn chỉ cần chọn hướng hợp nhất hoặc nói các bản ngang nhau. Chọn một giao diện không đồng nghĩa với duyệt mọi công cụ đã dùng.

## Hiệu ứng

Mỗi hiệu ứng phải có việc để làm: báo kết quả, chỉ ra chỗ vừa đổi, hoặc tạo một điểm nhấn.

- **Trang chủ, trang giới thiệu:** một điểm nhấn là đủ.
- **Màn hình cần tập trung**, như viết bài hay nhập liệu: giữ yên tĩnh.

## Khi web cần nổi bật thương hiệu

Web bán hàng thì trả lời các câu này trước khi chốt phong cách:

- Bán cho ai, và họ đang cần gì?
- Bạn khác chỗ khác ở điểm nào?
- Giọng văn thế nào: thân mật, sang trọng, hay thẳng thắn?
- Đã có sẵn gì: logo, màu, ảnh sản phẩm thật?

Rồi chọn **một** dấu ấn dễ nhớ, như một màu, một kiểu chữ hoặc một kiểu ảnh, và lặp lại ở mọi trang. Học cách sắp xếp của mẫu, đừng chép nguyên vẻ ngoài của một hãng: khách sẽ nhớ hãng đó, không nhớ bạn.

[Xem những skill còn thử nghiệm](../../README.md#skills). Bạn có thể làm theo các bước trên mà không cần cài skill.
