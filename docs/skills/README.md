# Các skill

Xem [bảng trạng thái](../../README.md#skills) trước khi dùng. Chỉ cài và dùng hằng ngày các skill ở `trusted`. Skill ở `trial` chỉ dùng trong bài kiểm thử riêng. Bản ở `review` được lưu để xem sau.

Chưa biết chọn skill nào thì gõ [`/johnny-mode`](skill-tools/johnny-mode.md) kèm mục tiêu, nó sẽ chọn giúp bạn.

Muốn gọi thẳng một skill thì gõ `/` và tên của nó, ví dụ `/teach`. Skill nào agent được tự dùng thì trang của skill đó có ghi.

## Gọi skill trong từng agent

Các trang ở đây viết theo kiểu `/tên-skill`. ChatGPT dùng ký hiệu khác ([tài liệu của OpenAI](https://learn.chatgpt.com/docs/build-skills)):

| Bạn đang dùng | Cách gọi |
|---|---|
| Claude Code, Antigravity | `/johnny-mode` kèm mục tiêu |
| App ChatGPT trên máy tính | Gõ `@` rồi chọn `johnny-mode` |
| Codex (dòng lệnh hoặc trong VS Code) | `$johnny-mode` kèm mục tiêu |

**ChatGPT trên web và điện thoại** không đọc được skill nằm trên máy bạn. Ở đó bạn phải tự tải từng skill lên, và [OpenAI chỉ mở cho một số gói Business, Enterprise, Healthcare và Edu](https://help.openai.com/en/articles/20001066-skills-in-chatgpt).

## Lên kế hoạch

- [grilling](planning/grilling.md): hỏi bạn tới khi kế hoạch hết chỗ mơ hồ
- [sharpen](planning/sharpen.md): viết lại yêu cầu cho sâu hơn
- [setup-issues](planning/setup-issues.md): tạo một chỗ ghi việc còn dở cho dự án

## Viết và sửa phần mềm

- [architect](coding/architect.md): phác hai cách tổ chức trước khi viết code
- [codebase-design](coding/codebase-design.md): chia code thành phần dễ dùng và dễ thử
- [domain-modeling](coding/domain-modeling.md): thống nhất từ ngữ của dự án và ghi quyết định lớn
- [improve-codebase-architecture](coding/improve-codebase-architecture.md): tìm chỗ code rối để sắp lại
- [blast-radius](coding/blast-radius.md): tìm chỗ một thay đổi có thể làm hỏng
- [two-axis-review](coding/two-axis-review.md): soát thay đổi theo luật của dự án và theo đề bài
- [tdd](coding/tdd.md): sửa lỗi kèm một test chứng minh
- [retro](coding/retro.md): rút kinh nghiệm sau một phiên làm việc
- [create-verification-skill](coding/create-verification-skill.md): cho agent cách tự thử app của bạn
- [maintain-verification-skill](coding/maintain-verification-skill.md): giữ cách thử đó đúng khi app thay đổi

## Giao diện

- [impeccable](design/impeccable.md): thiết kế, nhận xét và chỉnh màn hình
- [lucian-uxui](design/lucian-uxui.md): tìm và ghép thành phần tương tác, hiệu ứng từ Lucian UX/UI Prompt

## Tài liệu

- [docx](documents/docx.md): file Word
- [pptx](documents/pptx.md): file PowerPoint
- [xlsx](documents/xlsx.md): bảng tính
- [unslop](documents/unslop.md): làm bài viết bớt giọng máy

## Tìm hiểu và ghi nhớ

- [how](learning/how.md): một thứ hoạt động thế nào
- [why](learning/why.md): vì sao nó được làm như vậy
- [teach](learning/teach.md): giảng cho tới khi bạn hiểu
- [course](learning/course.md): học một chủ đề qua nhiều buổi trong thư mục riêng
- [reframe](learning/reframe.md): học từ chuyên môn của thứ bạn đang làm
- [ketchup](learning/ketchup.md): có gì mới trong cuộc trò chuyện này khi bạn vắng mặt
- [recall](learning/recall.md): công việc mấy ngày qua đang ở đâu

## Làm việc với người và agent khác

- [handoff](teamwork/handoff.md): bàn giao cho một phiên mới
- [show-me-your-work](teamwork/show-me-your-work.md): ghi lại quyết định khi agent tự chạy
- [to-questionnaire](teamwork/to-questionnaire.md): soạn câu hỏi gửi cho người biết câu trả lời
- [pr](teamwork/pr.md): viết mô tả pull request kèm bằng chứng và mức rủi ro

## Quản lý skill

- [johnny-mode](skill-tools/johnny-mode.md): lệnh chính, tự chọn skill
- [find-skills](skill-tools/find-skills.md): tìm skill có sẵn
- [skill-security](skill-tools/skill-security.md): kiểm tra skill có an toàn không
- [skill-stocktake](skill-tools/skill-stocktake.md): kiểm kê các skill đang cài
- [writing-for-agents](skill-tools/writing-for-agents.md): viết skill và luật cho agent
