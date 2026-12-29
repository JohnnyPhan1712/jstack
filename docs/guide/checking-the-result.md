# Kiểm tra kết quả

"Xong rồi" chỉ là lời nói. Hãy đòi một thứ mà chính bạn kiểm tra được.

## Chọn bằng chứng hợp với việc

Khi đã có giao diện ưng ý, dùng [impeccable](../skills/impeccable.md) để rà lỗi trước khi chốt. Ví dụ, nhờ agent giữ nguyên thiết kế, thử chuyển câu bằng bàn phím rồi kiểm tra con trỏ có về đúng đáp án đã chọn hay không. Yêu cầu làm lại cùng thao tác sau khi sửa.

Khi sửa lỗi, dùng [how](../skills/how.md) để lần theo luồng xử lý, rồi dùng [tdd](../skills/tdd.md) để xác nhận bài kiểm tra bắt được lỗi trước khi sửa. Khi gửi thay đổi để duyệt, [pr](../skills/pr.md) giúp trình bày kết quả trước và sau cùng rủi ro nếu gộp mã.

Nếu cần biết vì sao một quyết định thay đổi, dùng [why](../skills/why.md) để đối chiếu từng mốc với commit hoặc pull request.

| Việc | Bằng chứng yếu | Bằng chứng tốt |
|---|---|---|
| App | "Chạy build được", "test qua hết" | Màn hình hoặc lệnh vừa sửa được dùng thật, kèm ảnh chụp hoặc kết quả in ra |
| Sửa lỗi | "Tôi đã sửa nguyên nhân" | Cùng các bước đó, trước khi sửa thì hỏng, sau khi sửa thì chạy |
| Dữ liệu | Một con số tổng trông có vẻ đúng | Số tổng khớp với nguồn, cộng vài dòng được kiểm tra bằng tay |
| Tài liệu | "Tôi đã kiểm tra các thông tin" | Mỗi ý lấy từ nguồn có link bên cạnh, và link mở được |
| Kế hoạch | Một cái bảng gọn gàng | Mỗi việc có người phụ trách và ngày, các giả định được liệt kê ra |

Hai dòng app và sửa lỗi theo [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md#state-the-finish-condition-up-front). Các dòng còn lại áp dụng cùng ý đó cho loại việc khác.

Nếu có phần không kiểm tra được, câu trả lời đúng là "chưa chứng minh được", kèm lý do. Như vậy không tính là đạt.

## Cho mỗi app một cách để thử

Agent chỉ chứng minh được app chạy khi nó biết cách mở và dùng app. Chuẩn bị việc này một lần cho mỗi app, rồi bạn không phải tự bấm thử từng thay đổi nữa. Dựa trên [cách Lauren Tan kiểm tra dự án](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md#create-a-project-verification-skill).

**Một lần cho mỗi app.** Bảo agent viết ra, ngay trong dự án đó:

- cách mở app từ con số không, và dấu hiệu cho biết app đã sẵn sàng
- cách dùng app như một người thật
- cần lưu gì làm bằng chứng, như ảnh chụp màn hình, và lưu ở đâu
- cách đóng những gì nó đã mở
- các tính năng chính, cách vào từng tính năng, và dấu hiệu cho biết nó chạy đúng

Sau đó bảo nó làm theo chính hướng dẫn ấy một lần, từ đầu tới cuối. Hướng dẫn chưa ai chạy thử thì mới là bản nháp.

**Mỗi lần thay đổi.** Đòi bằng chứng ngay trong yêu cầu:

```text
Thêm nút lưu trữ tất cả đơn hàng đang chọn. Thử trong app đang chạy, đúng như cách người dùng làm.
Cho tôi xem ảnh trước và sau, và kiểm tra trong cơ sở dữ liệu là các đơn đã được lưu trữ.
```

**Khi app thay đổi.** Hướng dẫn sẽ cũ dần. Sau mỗi thay đổi lớn, bảo agent so lại hướng dẫn với app thật. Lauren Tan làm việc này ít nhất mỗi ngày một lần; với dự án nhỏ thì không cần tới mức đó (ý kiến của chúng tôi).

Với Word, dùng [docx](../skills/docx.md) để kiểm tra cấu trúc trước khi xuất. Đọc lại từng trang và so nội dung trong ô bảng, dấu đầu dòng với bản gốc.

Với bảng tính, dùng [xlsx](../skills/xlsx.md) để tính lại công thức sau khi sửa dữ liệu. Mở bản xem trước và kiểm tra tổng trước khi gửi.

Với PowerPoint, dùng [pptx](../skills/pptx.md) để xuất từng trang thành ảnh. So số liệu trên biểu đồ với nguồn và đọc thử kết luận ở kích thước trình chiếu.

## Dấu hiệu đáng ngờ

- **Rất tự tin nhưng không có bằng chứng.** Câu trả lời tốt sẽ nói "tôi chưa kiểm tra được chỗ này" khi đúng là vậy.
- **Con số đẹp quá mức.** Hỏi vì sao nó cao như thế, còn lý do nào khác không. Rồi yêu cầu đo lại. ([Các câu hỏi của Lauren Tan về số đo](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/06-verify-and-ship.md#vet-a-measured-number-with-benchmark-checklist))
- **Sửa nhiều hơn bạn yêu cầu.** Hỏi từng chỗ sửa thêm để làm gì, hoặc bảo bỏ đi.

## Khi thiếu công cụ

Nói rõ việc nào đang vướng và dữ liệu nào phải ở lại trên máy. Chẳng hạn:

> Tôi cần đọc chữ viết tay trên phiếu mỗi tuần. Giữ ảnh trên máy. Hãy thử công cụ sẵn có trước. Nếu thiếu, tìm phương án phù hợp, cho tôi xem nguồn, chi phí và quyền cần cấp. Trong lúc chờ, cứ chuẩn bị bảng nhập liệu.

Ưu tiên plugin hoặc kết nối chính thức khi cần truy cập dịch vụ. Nếu chỉ một dự án cần công cụ, hãy cài riêng cho dự án đó. Với skill dùng ở nhiều dự án mà chưa có plugin phù hợp, có thể [quản lý bản dùng chung qua CC Switch](../../README.md#cc-switch). Tránh cài hai bản cho cùng một agent.

Sau khi cài hoặc kết nối, yêu cầu agent thử lại đúng bước bị vướng. Với ví dụ trên, hãy đối chiếu một phiếu với dòng dữ liệu mà agent đã đọc.

## Trước khi cài một skill

Hãy yêu cầu agent chỉ ra những tệp đã đọc, những tệp còn thiếu và đoạn mã gây lo ngại. Có thể dùng [skill-security](../skills/skill-security.md) để đối chiếu. Đừng quyết định chỉ dựa vào điểm quét.

## Khi sửa mãi không được

Sau hai lần sửa hỏng, đừng thử lần thứ ba theo cùng kiểu. Có lẽ cả hai lần đều dựa trên một giả định sai ([Attack the Premise](https://github.com/cursor/plugins/blob/main/pstack/skills/principle-attack-the-premise/SKILL.md)):

```text
Hai lần sửa đều hỏng. Cả hai lần đã giả định điều gì? Kiểm tra giả định đó trước khi sửa tiếp.
```

## Khi một lỗi cứ lặp lại

Nếu phải nhắc cùng một lỗi lần thứ hai, hãy [tìm cách ngăn lỗi ngay trong quy trình](improving-agent-work.md).

[Xem những skill còn thử nghiệm](../../README.md#skills). Bạn có thể làm theo các bước trên mà không cần cài skill.
