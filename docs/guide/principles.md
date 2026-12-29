# 08 · Chỉnh cách làm bằng một câu ngắn

Khi agent đi chệch hướng, hãy nói rõ điều bạn muốn nó làm khác đi. Chẳng hạn, nếu mới thấy thông báo xuất tệp thành công, bạn có thể nói “Mở lại tệp và đối chiếu tổng tiền giúp tôi.” Câu này dùng được cả khi chưa cài skill.

Trong [Johnny Mode](../skills/johnny-mode.md), bạn cũng có thể nói “Áp dụng Prove It Works”. Agent tra [mục lục nguyên tắc](../../skills/johnny-mode/principles.md), đọc trọn quy tắc liên quan rồi làm theo trong phạm vi bạn cho phép. Mỗi nguyên tắc là một skill riêng. Nếu dùng trọn jstack, hãy chọn cả nhóm nguyên tắc trong lần đồng bộ và xem [danh sách đang thử nghiệm](../../README.md#skills). Thiếu bản nào, agent báo rõ và kiểm tra theo yêu cầu cụ thể của bạn.

**Cách nhận ra agent đã áp dụng.** Với mỗi nguyên tắc đã đọc trong phiên và thực sự ảnh hưởng đến lựa chọn, agent nêu tên kèm việc đã làm. Ví dụ, “Nhờ Prove It Works, tôi mở lại bảng tính và phát hiện tổng thiếu hàng cuối.” Nếu chỉ kể tên, bạn có thể hỏi “Vậy bạn đã đổi bước nào?”

## Tra theo tình huống

Bấm vào tên để xem ví dụ đầy đủ và dấu hiệu kiểm tra. Năm nhóm đầu dựa trên [hướng dẫn của Lauren Tan](https://github.com/cursor/plugins/blob/515153c48278e228906827ef27ff4b20584603b8/pstack/docs/guide/08-principles.md). Nhóm cuối là của Johnny.

## Chọn cách làm

| Nguyên tắc | Khi cần | Bạn có thể nói |
|---|---|---|
| [Laziness Protocol](../skills/principle-laziness-protocol.md) | Giới hạn thay đổi ở phần cần sửa | “Sửa đúng chỗ tính phí thôi.” |
| [Foundational Thinking](../skills/principle-foundational-thinking.md) | Chọn cấu trúc dữ liệu trước khi viết logic | “Vẽ thử một bản ghi trước.” |
| [Redesign from First Principles](../skills/principle-redesign-from-first-principles.md) | Xem lại thiết kế khi giả định cũ thay đổi | “Nếu ngay từ đầu đã có trả góp thì sao?” |
| [Attack the Premise](../skills/principle-attack-the-premise.md) | Thử lại giả định sau hai lần sửa không thành | “Xem lại giả định ban đầu đi.” |
| [Subtract Before You Add](../skills/principle-subtract-before-you-add.md) | Loại phần đã chứng minh là thừa trước khi thêm | “Có đoạn nào trùng mà bỏ được không?” |
| [Minimize Reader Load](../skills/principle-minimize-reader-load.md) | Làm rõ dữ liệu đến từ đâu và ai sửa được | “Chỉ giúp tôi chỗ nào đổi tổng tiền.” |
| [Outcome-Oriented Execution](../skills/principle-outcome-oriented-execution.md) | Giữ đích đến rõ ràng khi chuyển đổi theo đợt | “Chốt trước lúc nào được bỏ đường cũ.” |
| [Experience First](../skills/principle-experience-first.md) | Ưu tiên việc người dùng cần hoàn thành | “Thử đặt vé khi nhập sai một ô.” |
| [Exhaust the Design Space](../skills/principle-exhaust-the-design-space.md) | Thử các hướng thực sự khác nhau | “Cho tôi đổi qua lại giữa vài cách chọn chỗ.” |
| [Build the Lever](../skills/principle-build-the-lever.md) | Dùng công cụ để lặp lại việc có thể kiểm tra | “Viết cách để lần sau tôi tự đối chiếu.” |

## Tổ chức mã và dữ liệu

| Nguyên tắc | Khi cần | Bạn có thể nói |
|---|---|---|
| [Model the Domain](../skills/principle-model-the-domain.md) | Đặt quy tắc nghiệp vụ ở một nơi | “Liệt kê các trạng thái hợp lệ của đơn.” |
| [Boundary Discipline](../skills/principle-boundary-discipline.md) | Kiểm tra đầu vào tại nơi tiếp nhận | “Chặn ngày sai ngay lúc nhập tệp.” |
| [Type System Discipline](../skills/principle-type-system-discipline.md) | Dùng kiểu dữ liệu để chặn nhầm lẫn | “Thử đổi chỗ mã đơn và mã khách.” |
| [Make Operations Idempotent](../skills/principle-make-operations-idempotent.md) | Để thao tác chạy lại không tạo kết quả trùng | “Chạy lại hai lần có thêm bản ghi nào không?” |
| [Migrate Callers Then Delete Legacy APIs](../skills/principle-migrate-callers-then-delete-legacy-apis.md) | Chuyển hết nơi gọi trước khi bỏ giao diện cũ | “Còn ai dùng lệnh cũ không?” |
| [Separate Before Serializing Shared State](../skills/principle-separate-before-serializing-shared-state.md) | Tách nơi ghi khi làm song song | “Mỗi bên một bản, ai ghép kết quả?” |

## Kiểm chứng

| Nguyên tắc | Khi cần | Bạn có thể nói |
|---|---|---|
| [Prove It Works](../skills/principle-prove-it-works.md) | Kiểm chứng trên kết quả thật | “Mở thử tệp vừa xuất cho tôi xem.” |
| [Fix Root Causes](../skills/principle-fix-root-causes.md) | Sửa ở nơi phát sinh lỗi | “Tìm chỗ đầu tiên số tiền bị đổi.” |
| [Sequence Work into Verifiable Units](../skills/principle-sequence-verifiable-units.md) | Chia việc thành từng phần kiểm tra được | “Đổi một nhóm rồi kiểm tra trước khi làm tiếp.” |
| [Test Behavior, Not Implementation](../skills/principle-test-behavior-not-implementation.md) | Kiểm tra hành vi quan sát được | “Thay cách tính mà kết quả đúng thì bài thử vẫn phải qua.” |
| [Explain the Number](../skills/principle-explain-the-number.md) | Nêu cách đo và giới hạn của con số | “Nhanh hơn bao nhiêu và có làm đủ việc không?” |

## Phối hợp công việc

| Nguyên tắc | Khi cần | Bạn có thể nói |
|---|---|---|
| [Guard the Context Window](../skills/principle-guard-the-context-window.md) | Giữ lại quyết định quan trọng khi phiên kéo dài | “Giữ đường dẫn đến bằng chứng, tóm tắt phần còn dở.” |
| [Never Block on the Human](../skills/principle-never-block-on-the-human.md) | Tiếp tục phần độc lập trong khi chờ quyết định | “Phần nào làm được thì cứ làm, chưa gửi gì.” |

## Rút kinh nghiệm

| Nguyên tắc | Khi cần | Bạn có thể nói |
|---|---|---|
| [Encode Lessons in Structure](../skills/principle-encode-lessons-in-structure.md) | Ngăn lỗi lặp lại bằng một kiểm tra | “Lỗi này lặp hai lần rồi, chặn từ đâu được?” |

## Bốn nguyên tắc riêng của Johnny

| Nguyên tắc | Khi cần | Bạn có thể nói |
|---|---|---|
| [Source Transparency](../skills/principle-source-transparency.md) | Minh bạch nguồn | “Phần nào lấy từ nguồn, phần nào bạn tự đề xuất?” |
| [Restore Context](../skills/principle-restore-context.md) | Khôi phục ngữ cảnh | “Nhắc lại mình đã chốt điều gì cho bước này.” |
| [Reuse Existing Tools](../skills/principle-reuse-existing-tools.md) | Tận dụng công cụ có sẵn | “Công cụ sẵn có làm được không?” |
| [Quality First](../skills/principle-quality-first.md) | Ưu tiên chất lượng | “Gọn hơn thì có còn đúng không?” |

[Trở về mục lục hướng dẫn](README.md).
