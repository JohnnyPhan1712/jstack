# two-axis-review

## Nó làm gì

Soát một thay đổi trong code theo **hai hướng tách riêng**, mỗi hướng một agent phụ:

- **Đúng luật của dự án không:** so với các file ghi cách viết code của dự án, và tìm những dấu hiệu code khó sửa về sau, ví dụ trùng lặp.
- **Đúng yêu cầu không:** so với đề bài đã viết. Nó tìm chỗ thiếu, chỗ làm sai và chỗ làm thừa.

Hai phần được báo riêng, để code viết đẹp không che mất việc làm sai yêu cầu, và ngược lại.

## Khi nào dùng

Bạn gõ `/two-axis-review` khi đã làm xong một phần việc **có đề bài viết sẵn**, trước lúc gộp code.

- Không có đề bài thì nó chỉ soát được hướng thứ nhất. Muốn tìm lỗi nói chung, hãy dùng `/code-review` có sẵn trong Claude Code.
- Muốn biết thay đổi có làm hỏng chỗ khác không thì dùng [blast-radius](blast-radius.md).

## Ví dụ

```text
/two-axis-review Soát nhánh này so với main. Đề bài ở docs/specs/huy-lich.md
```

Bạn nhận được hai danh sách, mỗi lỗi kèm file, dòng và câu bị vi phạm, rồi một dòng tổng kết.

## Cần có sẵn

- Dự án dùng git, và một mốc để so sánh, ví dụ nhánh `main`. Bạn không nói mốc thì nó sẽ hỏi.
- Muốn nó tự đọc đề bài từ issue thì cần `gh` (GitHub) hoặc `glab` (GitLab).

## Lưu ý

Mỗi lần chạy dùng hai agent phụ, nên tốn hơn một lần soát thường. Nó chỉ báo lỗi, không tự sửa.

Bản gốc: [Matt Pocock](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md), tên gốc là `code-review`. Đã đổi: tên, chỉ bạn mới gọi được, không cần cài thêm bộ skill của Matt, và tự soát lần lượt khi không có agent phụ.
