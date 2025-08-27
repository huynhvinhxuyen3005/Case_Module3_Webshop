# ShopX - Ứng dụng Web Quản lý Bán hàng

## Mô tả
Ứng dụng web quản lý bán hàng với 2 loại tài khoản:
- **Admin**: Quản lý sản phẩm, quản lý đơn hàng, xem tất cả đơn hàng của mọi người
- **User**: Mua hàng, xem đơn hàng của mình, chỉnh sửa thông tin cá nhân

## Chức năng chính

### Trang chủ
- Hiển thị danh sách sản phẩm (ai cũng xem được)
- Mỗi sản phẩm gồm: tên, mô tả, giá, số lượng tồn
- Nếu đã đăng nhập với role admin thì sẽ thấy nút Sửa / Xóa trên sản phẩm
- Tìm kiếm sản phẩm theo tên

### Đăng ký / Đăng nhập
- Đăng ký tạo tài khoản mới (mặc định role là user)
- Đăng nhập thành công lưu vào localStorage
- Chuyển về trang chủ sau khi đăng nhập

### Quản lý sản phẩm (Admin)
- Thêm sản phẩm mới (mặc định createdBy là ID của admin đang đăng nhập)
- Sửa / Xóa sản phẩm
- Xem danh sách tất cả sản phẩm

### Mua hàng (User)
- Vào trang chi tiết sản phẩm, chọn số lượng và ấn Mua
- Tạo đơn hàng mới trong orders
- Kiểm tra tồn kho trước khi mua

### Quản lý đơn hàng
- **User**: Xem danh sách đơn hàng của mình, trạng thái (pending, delivered, cancelled)
- **Admin**: Xem tất cả đơn hàng, có thể đổi trạng thái

### Quản lý thông tin cá nhân
- Sửa tên, mật khẩu của tài khoản đang đăng nhập

## Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js (version 14 trở lên)
- npm hoặc yarn

### Cài đặt dependencies
```bash
npm install
```

### Chạy ứng dụng
1. Khởi động JSON Server (API):
```bash
npm run api
```

2. Trong terminal khác, khởi động React app:
```bash
npm start
```

3. Mở trình duyệt và truy cập: `http://localhost:3000`

## Tài khoản mẫu

### Admin
- Username: `admin`
- Password: `123`

### User
- Username: `user1`
- Password: `123`

## Cấu trúc dự án

```
src/
├── admin/           # Components cho Admin
│   ├── Dashboard/   # Dashboard admin
│   ├── Layout/      # Layout admin
│   ├── Order/       # Quản lý đơn hàng
│   └── Product/     # Quản lý sản phẩm
├── components/      # Components chung
│   ├── Auth/        # Đăng nhập/Đăng ký
│   ├── General/     # Header, Footer, Main
│   ├── Home/        # Trang chủ, chi tiết sản phẩm
│   ├── Order/       # Đơn hàng của user
│   └── User/        # Thông tin cá nhân
├── context/         # Context API
├── guards/          # Route guards
├── pages/           # Trang lỗi
├── routes/          # Định tuyến
├── services/        # API services
└── utils/           # Utilities
```

## Công nghệ sử dụng

- **Frontend**: React 18, Ant Design
- **Routing**: React Router DOM
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Mock API**: JSON Server
- **Date/Time**: Day.js

## Tính năng bảo mật

- Route guards cho các trang yêu cầu đăng nhập
- Phân quyền theo role (admin/user)
- Validation dữ liệu đầu vào
- Error handling cho các API calls

## Trạng thái đơn hàng

- **pending**: Chờ xử lý
- **delivered**: Đã giao
- **cancelled**: Đã hủy

## Lưu ý

- Ứng dụng sử dụng JSON Server làm mock API, dữ liệu sẽ được reset khi restart server
- Để deploy production, cần thay thế JSON Server bằng backend thực tế
- Tất cả mật khẩu được lưu dưới dạng plain text (chỉ dành cho demo)
