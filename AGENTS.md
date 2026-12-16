# AGENTS.md — Kinh Nghiệm Kỹ Thuật & Sư Phạm Dự Án Trợ Lý AI Môn Toán 6 (Thầy Nguyễn Tiến Túc — Trường THCS Thành An)

Tài liệu cô đọng các bài học thực chiến khi xây dựng và nâng cấp ứng dụng web 1 tệp HTML độc lập (`Zero-CDN`, chạy Offline 100%, sẵn sàng GitHub Pages) bám sát **9 chương Toán 6 — SGK Kết nối tri thức với cuộc sống (GDPT 2018)** và **Ma trận, Bản đặc tả Kiểm tra Cuối Học kỳ I (14/12 · Sở GDĐT Ninh Bình, Cụm CM THCS Số 02 · Năm học 2026–2027)**.

---

## 1. Cấu Trúc Đề Thi Chuẩn Ma Trận & Bản Đặc Tả 14/12 (V03)
- **Phân bố 5 chương HK1 (63 tiết · 10,0 điểm):**
  - Chương I (12 tiết): `2,0đ` (20%) — `TN1 (0,25đ)` + `Bài 1a (0,5đ)` + `Bài 1b (0,75đ)` + `Bài 3b (0,5đ)`.
  - Chương II (14 tiết): `2,25đ` (22,5%) — `TN2 (0,25đ)` + `Bài 4a (0,5đ)` + `Bài 4b (1,5đ)`.
  - Chương III (16 tiết): `2,5đ` (25%) — `TN3, TN4 (0,5đ)` + `Bài 2a (0,5đ)` + `Bài 2b (0,5đ)` + `Bài 3a (0,5đ)` + `Bài 3c PLC (0,5đ)`.
  - Chương IV (12 tiết): `2,0đ` (20%) — `TN5, TN6 (0,5đ)` + `Bài 5a, b (1,5đ)`.
  - Chương V (9 tiết): `1,25đ` (12,5%) — `TN7 (0,25đ)` + `TN8 (0,25đ)` + `Bài 6a (0,25đ)` + `Bài 6b (0,5đ)`.
- **Tỉ lệ mức độ nhận thức:** `30% Nhận biết (3,0đ)` – `30% Hiểu (3,0đ)` – `40% Vận dụng (4,0đ)` (tỉ lệ chung `60% – 40%`).
- **Thang điểm gốc không quy đổi:** `Phần I TNKQ` (`8 câu × 0,25đ = 2,00đ`: 5 NB + 3 TH) + `Phần II Tự luận` (`6 bài / 12 ý = 8,00đ`, mọi bước tự chấm đúng `+0,25đ`) = **`10,00 điểm`**.
- **Ràng buộc sư phạm đặc thù 14/12:**
  - `Bài 3c (Vận dụng PLC · 0,5đ)`: Chỉ sử dụng phép cộng, trừ số nguyên và quy tắc dấu ngoặc (`m − (x + n) = c`), **tuyệt đối không đòi hỏi xét ước âm hay chia hết trong ℤ**.
  - `Bài 5a (0,5đ)`: Vẽ hình bình hành / hình chữ nhật / hình thoi bằng dụng cụ học tập kèm SVG mẫu hướng dẫn ở phần đáp án.
  - `Bài 5b (1,0đ)`: Mảnh đất / sân vườn **hình ghép thực tiễn** (chữ L hoặc khu vườn có lối đi) kèm SVG tham số dùng `currentColor`.
- **Giao diện bảng Ma trận đa thiết bị:** Đặt bảng Ma trận 14/12 trong `<details>` + wrapper `.mt-tbl-wrap { overflow-x: auto; max-width: 100%; }` để mở xem chi tiết ngay trên điện thoại `360px` mà giữ `0` cuộn ngang cấp trang.

## 2. Xưởng Tự Phối Đề 9 Chương × 7 Bậc Phân Hóa × Ma Trận GDPT 2018 (Zero-Regression V02)
- Giữ trọn chế độ **Xưởng Tự Phối Đề 9 Chương** (Tập 1 Ch.I–V & Tập 2 Ch.VI–IX) với 7 bậc phân hóa (`Trung bình` đến `Xuất sắc`) và bộ chọn mức độ riêng cho Trắc nghiệm (`Nhận biết, Thông hiểu, Vận dụng, Vận dụng cao`) và Tự luận (`Biết, Hiểu, Vận dụng, Vận dụng cao`).
- **90 Thẻ lật 3D chẩn đoán lỗ hổng (10 thẻ/chương):** Gắn rõ nhãn lỗ hổng (`gap`), thanh 10 chấm chọn nhanh, bộ lọc *"Chỉ thẻ làm sai"* và đồng bộ tức thì KPI trên thanh trạng thái (`renderHeroKpis()` gọi trong cả `recordMastery`, `recordWeakness`, `healWeakness`).
- **Trạm 4 chọn từng chương tự sinh đề:** Chọn 1 hoặc nhiều chương, mức độ, số câu TN (`5/8/10`) và tùy chọn kèm `1–2` bài TL; khi đổi checkbox chỉ toggle class `.on` trên thẻ cha để giữ nguyên focus DOM.

## 3. Gia Sư Socrates 100% Offline, 11 Nút Mẫu Động Hay Sai Sót & 3 Nấc Gợi Mở (V05)
- **Chuẩn ký hiệu THCS:** Tuyệt đối không dùng ký hiệu suy ra hay tương đương (`⇒`, `⇔`, `=>`, `<=>`, `→`, `↔`); thay bằng *"nên"*, *"do đó"*, *"suy ra"*; giữ nguyên phân số ở bước trung gian.
- **Trạm 2 tinh gọn 100% Offline (V05):** Gỡ bỏ hoàn toàn giao diện Lớp 1 (Cầu nối Apps Script), Lớp 2 (BYOK API Key) và khu vực tải/dán ảnh để học sinh lớp 6 thao tác tức thì, không cần mạng, không cần cấu hình hay lo hết hạn mức token (tệp `apps_script_giasu_toan6.gs` vẫn lưu trong thư mục làm việc nếu thầy cần dùng riêng sau này).
- **11 bộ sinh đề mẫu động chuyên trị lỗi hay sai (`TUTOR_SAMPLE_BANK`):** Gồm *Dấu ngoặc, ƯCLN, Phân số, Giảm giá, Trung điểm, Lũy thừa & Thứ tự, BCNN, Số thập phân, Hình ghép & Lát gạch, Đối xứng, Xác suất* — mỗi lần nhấp sinh 1 đề hoàn toàn mới (xoay vòng 3–4 biến thể + số liệu ngẫu nhiên, chống trùng liên tiếp) kèm dải cảnh báo bẫy cụ thể ngay phía trên ô đề bài.
- **22 bộ nhận diện đơn mục tiêu (`FOCUSED_RULES`):** Ưu tiên `priority = 9` cho `doi_xung` và `xac_suat` để câu hỏi đối xứng của hình thang cân/hình thoi không bị khớp nhầm sang công thức diện tích và câu hỏi xác suất tối giản không bị khớp nhầm sang phép tính phân số; `goc` loại trừ cụm *"giá gốc"*. Nấc 3 soi thẳng dòng bị sai và không lộ đáp số cuối.
- **Thuật ngữ đồng nhất (V04–V05):** Dùng `Học kỳ 1 (I–V)` và `Học kỳ 2 (VI–IX)` trong Trạm 3 và Trạm 4 thay cho `Chỉ Tập 1` / `Chỉ Tập 2`.

## 4. Quản Lý Phiên Bản & Kiểm Chứng Bắt Buộc
- Lưu giữ đầy đủ các phiên bản trước (`V01`, `V02`, `V03`, `V04`, `V05`) không xóa đè; chỉ sao chép bản mới nhất sang `index.html` và trỏ `.bat` sau khi vượt qua toàn bộ Cổng Kiểm Chứng (gỡ sạch DOM Lớp 1/2/tải ảnh + 30 mã đề Ma trận 14/12 + 11×6=66 lượt bấm mẫu động liên tiếp + 3 nấc Socrates Offline + 540 TN + 540 TL + 9 chương Trạm 4 + kiểm thử trình duyệt thực Desktop 1280px & Mobile 360px).
