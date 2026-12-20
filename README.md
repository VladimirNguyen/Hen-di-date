# Đi chơi với tớ nhé? 💌

Thiệp mời đi chơi bằng tiếng Việt với mèo pixel ôm tim và nút “Hông” biết chạy. Người nhận có thể chọn nhiều hoạt động theo thứ tự mong muốn, đặt ngày giờ theo giờ Việt Nam, viết lời nhắn rồi xem lại lịch trước khi gửi qua FormSubmit.

## Chạy trên máy tính

Cài Git và Node.js 22.13 trở lên kèm npm. Mở PowerShell hoặc Terminal trong VS Code và chạy các lệnh sau.

```powershell
git clone https://github.com/VladimirNguyen/Hen-di-date.git
cd Hen-di-date
npm ci
npm run dev
```

Mở địa chỉ Local hiện trong Terminal. Bạn có thể thử giao diện, chọn lịch và sao chép kết quả khi chưa cấu hình email. Nhấn Ctrl+C để dừng.

## Cấu hình gửi lịch

1. Mở đường dẫn `/kich-hoat` trên trang của bạn, nhập email nhận lịch và bấm **Gửi yêu cầu kích hoạt**. Bấm **Activate Form** trong thư FormSubmit.
2. Sao chép `.dev.vars.example` thành `.dev.vars` ở thư mục gốc. Điền mã biểu mẫu công khai trong thư vào `PUBLIC_FORM_ID`. Giữ địa chỉ email, liên kết kích hoạt và khóa API ngoài tệp này. Mã biểu mẫu sẽ được gửi đến trình duyệt.
3. Dừng máy chủ phát triển. Tạo bản build và khởi tạo bảng giới hạn lượt gửi một lần cho cơ sở dữ liệu cục bộ mới.

```powershell
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_vengeful_eternity.sql
npm run dev
```

Khi triển khai, cấu hình biến môi trường trên máy chủ và liên kết Cloudflare D1 tên `DB`. Áp dụng migration trong `drizzle/`. Kiểm tra kích hoạt với tên miền dùng để nhận lịch. Dự án cần chạy API phía máy chủ nên GitHub Pages đơn thuần không chạy được toàn bộ chức năng.

## Cấu trúc và dữ liệu

- `app/page.tsx` quản lý các bước chọn và gửi lịch.
- `app/art.tsx` và `app/globals.css` chứa hình minh họa, hiệu ứng và giao diện.
- `app/plan.ts` định nghĩa hoạt động và kiểm tra ngày giờ.
- `app/api/hen/route.ts` kiểm tra dữ liệu và cho phép tối đa 10 lượt gửi trên toàn trang trong 60 giây. Mỗi lượt có mã riêng trong tiêu đề email. Người nhận có thể chọn **Gửi lịch khác** sau khi gửi thành công. D1 chỉ lưu mốc thời gian giới hạn gửi. FormSubmit nhận nội dung lịch và lời nhắn khi khách xác nhận gửi.
- `.openai/hosting.json` chỉ có cấu hình liên kết tài nguyên. Mã dự án triển khai và giá trị cấu hình hộp thư được giữ riêng.

Ý tưởng nút né chuột lấy cảm hứng từ [do-you-love-me](https://github.com/nguyenthinh-contact/do-you-love-me). Phông [Baloo 2](https://github.com/google/fonts/tree/main/ofl/baloo2) được phân phối theo [SIL Open Font License](public/OFL.txt).
