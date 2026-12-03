---
layout: default
title: Bao cao Bai 5 - Cloud Computing
---


# BÀI 5 – TRIỂN KHAI QUA CÁC MÔ HÌNH DỊCH VỤ

**MSSV:** 2324802010371  
**Họ tên:** Hồ Công Tín  
**Repository:** https://github.com/2324802010371-dev/tdmu-cloud-lab  
**Vercel:** https://notes-api-2324802010371.vercel.app

## 1. Kết quả thực nghiệm

- GitHub Actions: Kiểm thử tự động thành công.
- CI: Đã có lần chạy thất bại và lần chạy thành công mới nhất.
- Vercel: Triển khai Production thành công.
- Đăng ký và đăng nhập: Thành công.
- JWT: Không có token trả HTTP 401; có token trả HTTP 200.
- CREATE: HTTP 201.
- READ: HTTP 200.
- UPDATE: HTTP 200.
- UPLOAD: HTTP 200.
- DELETE: HTTP 204; kiểm tra lại trả HTTP 404.

## 2. Bảng đo độ trễ Vercel

| Lần đo | Thời gian (giây) |
|---|---:|
| 1 | 0.336396 |
| 2 | 0.051632 |
| 3 | 0.047687 |
| 4 | 0.049690 |
| 5 | 0.051940 |
| Trung bình 4 lần sau | 0.050237 |

Nhận xét: Lần gọi đầu mất 0.3364 giây, cao hơn khoảng 6,7 lần trung bình 4 lần sau. Kết quả có thể chịu ảnh hưởng bởi khởi động lạnh, thiết lập kết nối ban đầu và độ trễ mạng. Chưa đủ căn cứ khẳng định chắc chắn nguyên nhân.

## 3. Bảng 1 – Ma trận trách nhiệm chia sẻ

Quy ước: NCC là nhà cung cấp; Nhóm là người triển khai.

| Lớp | Azure VM (IaaS) | Vercel (PaaS/FaaS) | MongoDB Atlas (DBaaS) | GitHub (SaaS) |
|---|---|---|---|---|
| Phần cứng, mạng vật lý | NCC | NCC | NCC | NCC |
| Ảo hóa | NCC | NCC | NCC | NCC |
| Hệ điều hành, vá lỗi | Nhóm | NCC | NCC | NCC |
| Runtime | Nhóm | NCC | NCC | NCC |
| Mã ứng dụng | Nhóm | Nhóm | Nhóm* | Nhóm* |
| Dữ liệu và phân quyền truy cập | Nhóm | Nhóm | Nhóm | Nhóm |
| Co giãn khi tải tăng | Nhóm | NCC | NCC + Nhóm | NCC |

*Với MongoDB Atlas và GitHub, Nhóm quản lý mã ứng dụng kết nối dữ liệu hoặc mã nguồn lưu trên nền tảng. Hai dịch vụ này không trực tiếp thực thi API Express.*

Nhóm vẫn chịu trách nhiệm chọn phiên bản runtime, quản lý dependencies và bảo mật ứng dụng trên Vercel.

## 4. Bảng 2 – So sánh Vercel và Azure VM

| Tiêu chí | Vercel | Azure VM |
|---|---|---|
| Số bước thao tác đến khi chạy được | Khoảng 5 bước chính | Không triển khai |
| Độ trễ lần đầu | 0.3364 giây | Không có số liệu |
| Trung bình 4 lần sau | 0.0502 giây | Không có số liệu |
| Ai cập nhật Node.js | Vercel quản lý runtime; Nhóm chọn phiên bản và cập nhật dependencies | Nhóm |
| Chi phí trong tháng | Chưa xác minh tại Billing | Không triển khai |

Phần C – Azure VM là phần tùy chọn nên không thực hiện.

## 5. Nhận xét và kết luận

Qua thực nghiệm, Vercel giúp triển khai ứng dụng nhanh mà không cần tự quản lý máy ảo, hệ điều hành và hạ tầng.

Nhóm chịu trách nhiệm về mã nguồn, dữ liệu, biến môi trường, phân quyền và bảo mật ứng dụng.

Azure VM cho phép kiểm soát hệ điều hành và runtime sâu hơn nhưng yêu cầu nhiều công việc quản trị.

Với API thực hành có quy mô nhỏ, Vercel là lựa chọn phù hợp nhờ khả năng triển khai tự động qua GitHub.

## 6. Kết luận chung

Bài thực hành đã triển khai thành công API Express trên Vercel, kết nối MongoDB Atlas và Supabase, thiết lập CI bằng GitHub Actions, kiểm thử xác thực JWT và các chức năng quản lý ghi chú.

Nhóm hoàn thành các phần bắt buộc A, B và D; không thực hiện Phần C vì đây là nội dung tùy chọn.
