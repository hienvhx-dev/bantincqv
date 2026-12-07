# Bản tin CQV VNPost

Bản tin theo dõi kết quả thực hiện theo Chuyên quản vùng (CQV), cùng khung với Bản tin Dsale.
Toàn bộ chỉ tiêu được **tính lại từ các sheet chi tiết** (ghép theo mã đơn vị), không lấy số cứng của sheet Tổng quan.

## Cập nhật dữ liệu hàng tuần
1. Đặt tên file Excel theo ngày dữ liệu: `YYYY-MM-DD.xlsx` (ví dụ `2026-12-12.xlsx`).
2. Vào GitHub → thư mục `data/` → Add file → Upload files → Commit.
3. Vercel tự build lại sau ~1 phút. Mọi người mở cùng một link sẽ thấy dữ liệu mới.

File cũ giữ nguyên trong `data/`; chọn kỳ ở góc trên để xem lại. Khi có từ 2 file trở lên, bản tin tự so sánh với kỳ liền trước (▲/▼).
Có thể bấm **Mở file** để xem nhanh một file trên máy mà không cần upload.

## File nguồn (giữ nguyên thứ tự cột như file mẫu)
| Sheet | Dùng cho |
|---|---|
| `Tổng quan CQV` | Ngưỡng cảnh báo (Dsale, Bán chéo, Hỗ trợ), cột Lưu ý, đối soát |
| `Chi tiết Dsale` | % BĐX, % điểm bán, % GĐX/TNBH, BQ điểm/NV · gán CQV cho đơn vị |
| `Chi tiết Bán chéo` | LLBH, cơ hội chốt thắng, DT CRM + PayPost, % KH, % cùng kỳ |
| `Triển khai online` | Livestream, BĐX/NV phát sinh Leads, doanh thu online |
| `Hỗ trợ phát` | Sự vụ phát sinh / đã hỗ trợ theo CQV |
| `Hoạt động bán` | NVKD, GĐX có hoạt động bán trên CRM, NSBM |

Mã đơn vị ở sheet Dsale dạng `88000` được tự quy về `88` để ghép với các sheet khác.
NSBM của CQV / toàn mạng = bình quân NSBM các đơn vị (giống dòng Tổng trong file).

## Các trang
- Tổng quan · Chi tiết CQV · Dsale · Bán chéo · Triển khai online · Hỗ trợ phát · Hoạt động bán · Xếp hạng · Nhận định điều hành
- Bảng điều hành (heatmap theo ngưỡng), thẻ cảnh báo từng CQV, hồ sơ chỉ tiêu (radar) CQV so với toàn mạng, chi tiết từng đơn vị.
- Tải Poster (Zalo/Viber 1080 px hoặc 2160 px) theo toàn mạng / từng CQV; Chia sẻ link; Xuất Excel.
- Trang Nhận định có mục **Kiểm tra đối soát**: liệt kê chênh lệch giữa sheet Tổng quan CQV và số chi tiết, đơn vị thiếu trong sheet, CQV ghi khác nhau.
