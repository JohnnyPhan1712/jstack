# Giao việc cho agent

Hãy nói bạn muốn gì và làm sao biết là xong. Còn làm thế nào thì để agent lo.

## Một yêu cầu tốt có gì

Nhiều nhất năm phần, mỗi phần một câu ([Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/02-poteto-mode.md#what-goes-in-a-prompt)):

| Phần | Tự hỏi |
|---|---|
| Mục tiêu | Đang hỏng chỗ nào, hoặc tôi muốn có gì? |
| Thế nào là xong | Cuối cùng điều gì phải đúng? Phải trả lời được là đạt hay không đạt. |
| Bằng chứng | Tôi muốn nhìn thấy gì? |
| Điều tôi đã biết | File, link, con số hay dấu hiệu nào giúp agent khỏi phải tìm? |
| Giới hạn | Cái gì không được đổi? Khi nào phải dừng lại hỏi tôi? |

"Làm cho tốt hơn" không phải là cách kiểm tra. Không ai nói được nó đạt hay chưa.

**Một app**

```text
Từ hôm qua, file CSV xuất ra bị mất dòng cuối. Hãy làm lỗi xuất hiện lại trước, rồi mới sửa.
Xong nghĩa là file mẫu xuất ra đủ mọi dòng. Cho tôi xem số dòng trước và sau khi sửa.
```

**Dữ liệu**

```text
Tìm xem vì sao doanh thu tháng 3 trong báo cáo này khác với file kế toán.
Xong nghĩa là mọi chênh lệch đều chỉ ra được do dòng nào. Cho tôi xem các dòng đó. Không sửa file nào.
```

**Một tài liệu**

```text
Biến các ghi chú này thành báo cáo hai trang cho quản lý của tôi, người chưa biết gì về dự án.
Xong nghĩa là báo cáo mở đầu bằng quyết định chúng tôi cần, và mỗi con số có link tới nguồn.
```

**Một kế hoạch**

```text
Lập kế hoạch hai tuần tới cho nhóm bốn người. Đây là các việc cần làm và lịch rảnh của từng người.
Xong nghĩa là mỗi việc có một người phụ trách và một ngày, không ai bị quá tải. Liệt kê những gì bạn phải tự giả định.
```

## Những thứ nên bỏ ra

- **Các bước làm**, trừ khi có bước thật sự quan trọng. Agent có thể biết cách tốt hơn.
- **Phỏng đoán của bạn về nguyên nhân**, lúc mới đầu. Agent sẽ chỉ nhìn vào chỗ bạn chỉ. Để nó tự mô tả vấn đề trước, rồi bạn hãy nói phỏng đoán.

## Khi chính bạn cũng chưa chắc

Nếu cần làm rõ quyết định, dùng [grilling](../skills/grilling.md). Nếu người khác có thông tin bạn cần, dùng [to-questionnaire](../skills/to-questionnaire.md) để soạn câu hỏi gửi họ. Khi đã rõ mục tiêu, [sharpen](../skills/sharpen.md) giúp viết lại yêu cầu để kiểm chứng được kết quả.

| Tình huống | Nói |
|---|---|
| Bạn chưa tả rõ được điều mình muốn | "Hãy phỏng vấn tôi trước khi đề xuất. Mỗi lần chỉ hỏi một lượt câu hỏi." |
| Có thể agent hiểu sai ý bạn | "Nói lại bằng lời đơn giản xem bạn nghĩ tôi muốn gì. Chưa làm vội." |
| Bạn không biết nguyên nhân | "Chỉ tìm hiểu thôi. Cho tôi biết bạn biết gì, đã xem những gì và đoán khả năng nào cao nhất. Không sửa gì." |
| Có nhiều cách làm | "Cho tôi xem hai hoặc ba cách khác nhau, đủ nhỏ để so sánh." |

Hiểu sai ý là lỗi hay gặp nhất, và phỏng vấn là [cách Matt Pocock xử lý nó](https://github.com/mattpocock/skills/blob/main/README.md). Ba cách còn lại là của Lauren Tan: [nói lại yêu cầu](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/02-poteto-mode.md#what-goes-in-a-prompt), [tìm hiểu trước](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/03-understand.md#start-with-a-read-only-investigation) và [so sánh các cách](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/04-design.md#prototype-instead-of-debating).

## Cần lập kế hoạch tới mức nào?

Nếu nhiều phần mềm cùng tính tiền nhưng làm tròn khác nhau, dùng [codebase-design](../skills/codebase-design.md) để thiết kế một hàm tính chung và kiểm tra xem từng nơi gọi có còn tự chọn cách làm tròn được không.

Phần lớn việc không cần. Dựa trên [các mức của Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/04-design.md#how-much-design-work-does-a-task-deserve), đã rút gọn:

- **Việc nhỏ, dễ hoàn tác:** cứ giao luôn.
- **Câu hỏi thử là biết:** bảo agent làm thử nhanh, đừng bàn luận.
- **Việc khó hoàn tác, hoặc đụng nhiều phần:** yêu cầu một kế hoạch và duyệt trước khi bắt đầu.

Nếu hai nhóm dùng cùng một từ với hai nghĩa khác nhau, dùng [domain-modeling](../skills/domain-modeling.md) để làm rõ điểm bất đồng và chỉ ghi nghĩa đã thống nhất vào bảng thuật ngữ.

Khi nhiều phần của ứng dụng cùng xử lý một quy tắc, dùng [architect](../skills/architect.md) để so sánh hai cách thiết kế và chọn nơi chịu trách nhiệm tính toán.

Nếu bạn mô tả được vấn đề nhưng chưa biết tên chuyên môn, dùng [reframe](../skills/reframe.md) để tìm thuật ngữ và viết lại yêu cầu kèm ví dụ.

Nếu cùng một lỗi cứ xuất hiện ở nhiều phần của dự án, dùng [improve-codebase-architecture](../skills/improve-codebase-architecture.md) để xem sơ đồ trước và sau khi sửa, rồi chọn phần cần làm trước.

Khi cần rà lại các skill đã cài, dùng [skill-stocktake](../skills/skill-stocktake.md) và nêu tên agent cần xem. Kiểm tra lý do trước khi quyết định bỏ một skill.

## Khi muốn làm tiếp ở phiên mới

Nêu phần việc đang dở để agent đối chiếu lịch sử dự án với các file hiện tại. Nếu dùng [johnny-mode](../skills/johnny-mode.md#làm-tiếp-việc-cũ), bạn có thể gõ `/johnny-mode pick-up` kèm tên việc.

Nếu vẫn ở trong cùng cuộc trò chuyện, dùng [ketchup](../skills/ketchup.md) để xem việc gì đã xong và quyết định nào đang chờ bạn.

Khi công việc trải qua nhiều cuộc trò chuyện, dùng [recall](../skills/recall.md) để đối chiếu các quyết định cũ với tình trạng hiện tại. Nêu rõ chủ đề và khoảng thời gian cần xem.

Nếu bạn muốn học một chủ đề qua nhiều buổi, mở một thư mục riêng rồi gọi [course](../skills/course.md) kèm điều bạn muốn tự làm được sau khóa học.

## Khi chuyển sang việc khác

Mở phiên mới, hoặc nói "việc mới". Nếu không, agent có thể tưởng đó là bước tiếp theo của việc cũ.

[Xem những skill còn thử nghiệm](../../README.md#skills). Bạn có thể làm theo các bước trên mà không cần cài skill.
