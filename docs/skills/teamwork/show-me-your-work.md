# show-me-your-work

## Nó làm gì

Bắt agent **ghi lại từng quyết định** khi làm việc dài: lúc nào, đã chọn gì, vì sao, bằng chứng ở đâu, kết quả ra sao. Ghi sai thì thêm dòng mới để sửa, không xóa dòng cũ.

Cuối cùng agent so nhật ký với những gì thật sự đã xảy ra, rồi nhờ một agent khác đọc lại và chỉ ra chỗ bạn nên để ý.

## Khi nào dùng

Bạn gõ `/show-me-your-work` khi để agent chạy lâu hoặc chạy lúc bạn vắng mặt, và muốn xem lại sau. Việc ngắn thì không cần.

## Ví dụ

```text
/show-me-your-work Chuyển 40 màn hình sang bố cục mới. Tôi quay lại vào buổi chiều.
```

Khi quay lại, bạn có file `decisions.tsv` mở được bằng Excel, và phần "Attention" ở cuối câu trả lời nói chỗ nào đáng xem.

## Cần có sẵn

Bash để chạy script ghi nhật ký. Phần nhờ agent khác đọc lại chỉ chạy khi agent được phép gọi agent phụ; nếu không, nó sẽ nói là đã bỏ qua.

Bản gốc: [Lauren Tan](https://github.com/cursor/plugins/blob/main/pstack/skills/show-me-your-work/SKILL.md). Đã đổi để chạy với Claude Code, Antigravity và ChatGPT.
