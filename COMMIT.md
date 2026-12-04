# Quy ước thông điệp commit

Dự án sử dụng quy ước commit sau để làm rõ mục đích của mỗi thay đổi.

## Định dạng

```
<loại>: <mô tả ngắn gọn>
```

Ví dụ:
```
feat: thêm controller quản lý sản phẩm
fix: sửa lỗi kết nối database
```

## Các loại commit phổ biến

| Loại | Ý nghĩa | Khi nào dùng |
|------|---------|--------------|
| `feat` | Tính năng mới | Thêm tính năng, controller, route, service, model mới |
| `fix` | Sửa lỗi | Sửa bug, lỗi logic, lỗi xử lý dữ liệu |
| `docs` | Tài liệu | Cập nhật README, COMMIT.md, comment giải thích |
| `style` | Định dạng code | Thụt lỗi, dấu chấm phẩy, khoảng trắng, không thay đổi logic |
| `refactor` | Tái cấu trúc | Đổi tên biến, tách hàm, di chuyển file mà không đổi tính năng |
| `perf` | Tối ưu hiệu năng | Tối ưu truy vấn DB, giảm thời gian phản hồi |
| `test` | Thêm/sửa test | Viết unit test, integration test |
| `chore` | Dịch vụ chính thức | Cấu hình/build, cài thư viện, cập nhật package.json, .env |

## Ví dụ áp dụng cho dự án Store

- `Khởi tạo & cấu trúc thư mục` → `chore: khởi tạo cấu trúc thư mục dự án`
- `Cấu hình môi trường & kết nối DB (Fail-fast)` → `feat: cấu hình kết nối MongoDB`
- `Model & Service Class` → `feat: thêm model và service Store`
- `Middleware & bảo mật HTTP` → `feat: thêm middleware xác thực JWT`
- `Xử lý dữ liệu đầu vào` → `feat: thêm validation dữ liệu đầu vào`
- `Class Controller & Route (RESTful)` → `feat: thêm controller và route RESTful cho Store`

## Lưu ý

- Viết mô tả ngắn gọn, rõ ràng, bằng tiếng Việt hoặc tiếng Anh đều được.
- Không viết hoa chữ cái đầu của mô tả (trừ danh từ riêng).
- Không dùng dấu chấm ở cuối mô tả.
- Mỗi commit chỉ nên làm một việc duy nhất.
