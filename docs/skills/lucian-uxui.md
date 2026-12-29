# lucian-uxui

**Ai bắt đầu** · Bạn gọi.

## Nó làm gì

Tìm và ghép từng thành phần tương tác hoặc hiệu ứng (nút bấm, công tắc bảng giá, thông báo, biểu mẫu, hiệu ứng chữ và cuộn) từ kho 480 mẫu miễn phí của [Lucian UX/UI Prompt](https://lucianlabs.dev/en/uxui-prompt/).

Thay vì bạn phải tự lướt thư viện rồi chép từng đoạn mã, agent tự tìm bằng lệnh đi kèm, chỉ tải đúng các phần tử cần dùng, rồi chuyển sang khung code của dự án (HTML thuần, React, Next.js, Vue, Svelte, Astro) kèm dọn bộ lắng nghe sự kiện và giữ chế độ giảm chuyển động (`prefers-reduced-motion`).

## Khi nào dùng

Chỉ bạn gọi bằng `/lucian-uxui`, hoặc qua `/johnny-mode` khi cần thêm thành phần tương tác hay hiệu ứng động. Skill này chỉ lo từng món tương tác bên trong trang; bố cục và phong cách tổng thể vẫn theo dự án hoặc `impeccable`.

## Ví dụ

```text
/lucian-uxui Tìm hiệu ứng công tắc đổi giá tháng/năm và nút gửi bài cho trang chủ, ghép màu theo bảng màu hiện tại của dự án.
```

Agent tìm các phần tử khớp trong kho, tải mã của 1 đến 2 mẫu hợp nhất, nối biến màu `--ux-*` vào màu của dự án rồi liệt kê mã phần tử (`#ID`) kèm link mẫu ở cuối câu trả lời.

## Cần có sẵn

- Node.js 18 trở lên (để chạy script `scripts/lucian-uxui.mjs`).
- Kết nối mạng ra `lucianlabs.dev` (hoặc kho dự phòng `raw.githubusercontent.com`) ở lần tải đầu; sau đó danh mục được lưu tạm trên máy.

## Lưu ý

- Mỗi phần tử ghép vào dự án phải giữ dòng ghi chú bản quyền MIT ở đầu file (`Lucian UX/UI Prompt #ID`).
- Bản trong jstack đã chỉnh để không tự nhồi hiệu ứng vào mọi màn hình và giữ bảng màu, font, bo góc, bóng đổ theo phong cách chính của dự án.

## Dấu hiệu chạy đúng

- Agent chạy `search` trước khi `get`, không tự bịa mã phần tử.
- Cuối câu trả lời có danh sách mã `#ID`, nơi đã gắn, phần đã chỉnh và link mẫu gốc.

Bản gốc: [Seokwoooo](https://github.com/Seokwoooo/lucian-uxui/tree/main/skills/lucian-uxui).
