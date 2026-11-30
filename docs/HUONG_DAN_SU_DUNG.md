# Hướng dẫn sử dụng website Linh's Furniture

Tài liệu dành cho chủ cửa hàng và nhân viên vận hành. Gồm hai phần:

- **Phần A – Website công khai**: khách hàng xem sản phẩm, đặt lịch, liên hệ như thế nào.
- **Phần B – Trang quản trị (Admin CMS)** tại `/admin`: quản lý sản phẩm, nội dung, khách hàng, lịch hẹn, đơn hàng, email.

> Trong tài liệu, `https://<ten-mien>` là địa chỉ website thật (khi chạy trên máy: `http://localhost:3000`).

---

## Mục lục

- [A. Website công khai](#a-website-công-khai)
  - [A1. Các trang chính](#a1-các-trang-chính)
  - [A2. Xem sản phẩm](#a2-xem-sản-phẩm)
  - [A3. Đặt lịch xem showroom](#a3-đặt-lịch-xem-showroom)
  - [A4. Liên hệ nhanh: Zalo, gọi điện](#a4-liên-hệ-nhanh-zalo-gọi-điện)
- [B. Trang quản trị](#b-trang-quản-trị-admin-cms)
  - [B1. Đăng nhập & tài khoản](#b1-đăng-nhập--tài-khoản)
  - [B2. Phân quyền Admin / Sale](#b2-phân-quyền-admin--sale)
  - [B3. Trang Tổng quan (Dashboard)](#b3-trang-tổng-quan-dashboard)
  - [B4. Sản phẩm, biến thể, danh mục, bộ sưu tập](#b4-sản-phẩm-biến-thể-danh-mục-bộ-sưu-tập)
  - [B5. Import sản phẩm từ Excel](#b5-import-sản-phẩm-từ-excel)
  - [B6. Thư viện media (ảnh, video)](#b6-thư-viện-media-ảnh-video)
  - [B7. Nội dung web: trang chủ, trang, bài viết, menu, footer](#b7-nội-dung-web)
  - [B8. Bản nháp, xem trước, lịch sử phiên bản, thùng rác](#b8-bản-nháp-xem-trước-lịch-sử-phiên-bản-thùng-rác)
  - [B9. Tiếng Việt / tiếng Anh](#b9-tiếng-việt--tiếng-anh)
  - [B10. Khách hàng tiềm năng (Lead)](#b10-khách-hàng-tiềm-năng-lead)
  - [B11. Lịch hẹn](#b11-lịch-hẹn)
  - [B12. Đơn hàng](#b12-đơn-hàng)
  - [B13. Email tự động](#b13-email-tự-động)
  - [B14. Thông tin showroom](#b14-thông-tin-showroom)
  - [B15. Nhật ký thao tác (Audit log)](#b15-nhật-ký-thao-tác-audit-log)
- [C. Câu hỏi thường gặp](#c-câu-hỏi-thường-gặp)

---

## A. Website công khai

### A1. Các trang chính

| Trang | Đường dẫn | Nội dung |
|---|---|---|
| Trang chủ | `/` | Ảnh lớn đầu trang, bộ sưu tập nổi bật, phong cách, không gian, sản phẩm nổi bật, cảm hứng, câu chuyện thương hiệu. Các khối này sửa được trong admin (xem [B7](#b7-nội-dung-web)). |
| Tất cả sản phẩm | `/san-pham` | Danh sách sản phẩm đã xuất bản. |
| Chi tiết sản phẩm | `/san-pham/<slug>` | Ảnh, giá, chất liệu, thông số, biến thể, sản phẩm liên quan, nút đặt lịch / Zalo / gọi. |
| Theo phòng | `/phong-khach`, `/phong-an`, `/phong-ngu`, `/phong-lam-viec`, `/tu-son-mau`, `/phu-kien` (và trang con `/phong-khach/<danh-muc-con>`…) | Sản phẩm theo danh mục. |
| Phong cách | `/phong-cach`, `/phong-cach/<slug>` | Sản phẩm theo phong cách nội thất. |
| Không gian | `/khong-gian` | Mua theo không gian. |
| Cảm hứng | `/cam-hung`, `/cam-hung/<slug>` | Bài viết (blog). |
| Chính sách | `/chinh-sach/<slug>` | Đổi trả, bảo hành, giao hàng & lắp đặt, thanh toán… |
| Về chúng tôi | `/ve-chung-toi` | Giới thiệu. |
| Liên hệ | `/lien-he` | Hotline, email, địa chỉ + Google Maps, Zalo, giờ mở cửa, câu hỏi thường gặp. |
| Trang tự tạo | `/<slug>` | Trang tạo trong admin › Nội dung › Trang. |

Đầu trang có **menu chính** và **mega menu sản phẩm** (trên điện thoại là menu dạng ngăn kéo). Trạng thái **Đang mở cửa / Đã đóng cửa** tự tính theo giờ Việt Nam từ giờ mở cửa cài trong admin.

### A2. Xem sản phẩm

- Sản phẩm chưa có giá hiển thị **"Liên hệ"**. Có giá khuyến mãi thì hiện cả giá gốc và giá giảm.
- Tình trạng: *Có sẵn tại showroom*, *Mới về* hoặc *Nhận đặt làm*.
- Chỉ sản phẩm **đã xuất bản** mới hiện ra cho khách. Bản nháp chỉ thấy khi xem trước từ admin.

### A3. Đặt lịch xem showroom

1. Khách bấm **Đặt lịch** (trên header, nút liên hệ nổi, hoặc trang chi tiết sản phẩm).
2. Chọn ngày (Hôm nay / Ngày mai / các ngày sau) và khung giờ còn trong giờ mở cửa.
3. Nhập **Họ và tên**, **Số điện thoại / Zalo** (bắt buộc, 10 số bắt đầu bằng 0, chấp nhận dạng `+84`), món muốn xem (không bắt buộc).
4. Bấm **Xác nhận lịch**.

Sau khi gửi, hệ thống tự động:

- Tạo một **Khách hàng tiềm năng** (Lead) với nguồn *Website*, trạng thái *Mới*.
- Nếu có ngày hẹn: tạo thêm một **Lịch hẹn** trạng thái *Đã đặt*, gắn với lead đó.
- Gửi email báo cho nhân viên (và cho khách nếu khách có nhập email) – xem [B13](#b13-email-tự-động).

Nếu lưu lỗi, khách thấy thông báo "Không lưu được yêu cầu, vui lòng gọi hotline".

### A4. Liên hệ nhanh: Zalo, gọi điện

Nút **Liên hệ** nổi ở góc màn hình mở ra 3 lựa chọn: **Zalo**, **Gọi** (số hotline), **Đặt lịch**. Link Zalo và số điện thoại lấy từ admin › Cấu hình web › Thông tin showroom.

---

## B. Trang quản trị (Admin CMS)

### B1. Đăng nhập & tài khoản

- Vào `https://<ten-mien>/admin`, nhập email và mật khẩu.
- **Lần đầu tiên** (chưa có tài khoản nào) hệ thống cho tạo tài khoản đầu tiên, tài khoản này tự động là **Admin**.
- **Quên mật khẩu**: bấm *Quên mật khẩu* ở màn hình đăng nhập, link đặt lại gửi qua email (cần đã cấu hình gửi email thật – xem [B13](#b13-email-tự-động)).
- **Thêm nhân viên** (chỉ Admin): Hệ thống › Người dùng › *Tạo mới*: họ tên, email, số điện thoại, mật khẩu, **Vai trò** (*Quản trị* hoặc *Nhân viên bán hàng*). Mặc định là Nhân viên bán hàng.
- Nhân viên tự sửa được thông tin và mật khẩu của chính mình, không đổi được vai trò.
- Đổi ngôn ngữ giao diện admin (Tiếng Việt / English): bấm vào tài khoản ở góc → *Account*.

> Tài khoản mẫu khi chạy dữ liệu demo (`admin@linhfurniture.local` / `admin123`, `sale@linhfurniture.local` / `sale123`) **chỉ dùng để thử**. Trên website thật phải xoá hoặc đổi mật khẩu.

### B2. Phân quyền Admin / Sale

| Chức năng | Admin | Sale |
|---|---|---|
| Sản phẩm, danh mục, bộ sưu tập | Tạo / sửa / xoá | Chỉ xem |
| Giá sản phẩm, đơn giá, phí ship, giảm giá trong đơn | Sửa được | **Không** sửa được |
| Trang chủ, trang, bài viết, menu, footer, thông tin showroom | Sửa được | Không |
| Thư viện media | Tải lên, sửa, xoá | Tải lên, sửa (không xoá) |
| Import Excel | Có | Không |
| Lead, Lịch hẹn, Đơn hàng | Thấy **tất cả** | Chỉ thấy bản ghi **được giao cho mình** |
| Giao người phụ trách | Có | Không (Sale tự tạo thì tự giao cho mình) |
| Xoá lead / lịch hẹn / đơn | Có | Không |
| Ghi chú chăm sóc lead | Thêm / sửa / xoá | Chỉ **thêm** ghi chú mới |
| Cấu hình email, lịch sử email | Có | Không |
| Người dùng | Quản lý tất cả | Chỉ hồ sơ của mình |
| Nhật ký thao tác | Xem | Không |

### B3. Trang Tổng quan (Dashboard)

Màn hình đầu tiên sau khi đăng nhập có khối **Tổng quan bán hàng**:

- **Khách hàng tiềm năng theo trạng thái** (Mới, Đã liên hệ, Đã hẹn, Đã đến showroom, Đã chốt, Đã huỷ) – bấm vào từng dòng để mở danh sách đã lọc.
- **Khách mới 7 ngày qua**.
- **Đơn chờ xác nhận thanh toán** – số đơn và tổng tiền.
- **Lịch hẹn hôm nay** – giờ hẹn, tên khách, trạng thái.

Admin thấy số liệu toàn cửa hàng; Sale chỉ thấy số liệu của khách / lịch hẹn / đơn được giao cho mình.

### B4. Sản phẩm, biến thể, danh mục, bộ sưu tập

Nhóm menu **Sản phẩm** gồm: Sản phẩm, Lịch sử import, Danh mục, Bộ sưu tập, Thư viện media.

#### Danh mục

Sản phẩm › Danh mục › *Tạo mới*:

- **Tên danh mục**, **Slug** (đường dẫn, tự sinh từ tên), **Mô tả**, **Ảnh đại diện**.
- **Danh mục cha**: để làm danh mục con, ví dụ "Sofa góc chữ L" thuộc "Phòng khách".
- **Thứ tự** (số nhỏ hiện trước), **Hiện trong mega menu**.
- Nhóm **SEO**: tiêu đề, mô tả hiển thị trên Google.

#### Sản phẩm

Sản phẩm › *Tạo mới*. Thanh bên phải:

- **Mã sản phẩm** (bắt buộc, không trùng, ví dụ `C815C`) – dùng để khớp khi import Excel.
- **Slug**, **Tình trạng** (Có sẵn / Mới về / Nhận đặt làm), **Nổi bật (trang chủ)**, **Thứ tự sắp xếp**.

Các tab:

| Tab | Nội dung |
|---|---|
| **Thông tin** | Tên, **Giá (VNĐ)** (để trống = "Liên hệ"), **Giá khuyến mãi**, chất liệu, mô tả ngắn, mô tả chi tiết (soạn thảo định dạng), **Thông số kỹ thuật** (cặp Tên – Giá trị, ví dụ "Kích thước: 45 x 52 x 80 cm"). |
| **Hình ảnh & video** | Ảnh đại diện, bộ ảnh, video tải lên (mp4/webm) hoặc link YouTube. |
| **Biến thể** | Mỗi biến thể có: **Mã biến thể**, kích thước, màu sắc, chất liệu, giá, giá khuyến mãi, ảnh, **Còn hàng**. |
| **Liên kết** | Danh mục, bộ sưu tập, sản phẩm liên quan. |
| **SEO** | Tiêu đề, mô tả cho Google. |

Ô giá nhập số và tự hiển thị phân cách hàng nghìn kiểu VNĐ. Chỉ Admin sửa được giá.

Lưu ý: sản phẩm **tự lưu nháp** trong lúc gõ. Muốn khách thấy thì bấm **Xuất bản** (xem [B8](#b8-bản-nháp-xem-trước-lịch-sử-phiên-bản-thùng-rác)).

#### Bộ sưu tập

Sản phẩm › Bộ sưu tập: tên, dòng giới thiệu ngắn, mô tả, ảnh bìa, danh sách sản phẩm, **Nổi bật**, SEO. Có bản nháp / xuất bản như sản phẩm.

### B5. Import sản phẩm từ Excel

Dùng khi cần thêm hoặc cập nhật nhiều sản phẩm một lúc (chỉ Admin).

1. Vào **Sản phẩm** → thanh *Import từ Excel* phía trên danh sách → **Tải file mẫu (.xlsx)**.
   File mẫu có 3 sheet:
   - `SanPham` – nơi điền dữ liệu, từ dòng 2. Cột có dấu `*` là bắt buộc.
   - `HuongDan` – giải thích cách điền từng cột, có ví dụ.
   - `DanhMuc` – danh sách danh mục và bộ sưu tập **đang có** trong hệ thống.
2. Điền dữ liệu. Các cột:

   | Cột | Cách điền |
   |---|---|
   | Mã sản phẩm * | Bắt buộc, duy nhất. Trùng mã đã có = cập nhật sản phẩm đó. |
   | Tên sản phẩm * | Bắt buộc khi tạo mới (tiếng Việt). |
   | Tên tiếng Anh | Không bắt buộc. |
   | Giá (VNĐ), Giá khuyến mãi (VNĐ) | Số, ví dụ `12500000` hoặc `12.500.000`. |
   | Chất liệu, Mô tả ngắn | Chữ. |
   | Danh mục, Bộ sưu tập | Slug hoặc tên **đã có**, nhiều giá trị cách nhau dấu phẩy. |
   | Tình trạng | `Có sẵn` / `Mới về` / `Đặt làm` (có ô chọn sẵn). |
   | Nổi bật | `Có` / `Không`. |
   | Thứ tự | Số nguyên. |
   | Thông số | `Tên: Giá trị`, cách nhau dấu `;` hoặc xuống dòng. |
   | Ảnh | Tên file ảnh **đã có** trong Thư viện media, cách nhau dấu phẩy. Ảnh đầu = ảnh đại diện. |
   | Link video YouTube | Không bắt buộc. |

3. Bấm **+ Đợt import mới** (hoặc menu *Lịch sử import* › Tạo mới), chọn file `.xlsx` và tuỳ chọn:
   - **Chế độ**: *Tạo mới + cập nhật theo mã* / *Chỉ tạo mới (bỏ qua mã đã có)* / *Chỉ cập nhật mã đã có*.
   - **Trạng thái sản phẩm**: *Xuất bản ngay* hoặc *Lưu bản nháp*.
   - **Chỉ kiểm tra (không ghi dữ liệu)**: nên bật ở lần đầu để xem trước lỗi.
4. Bấm **Lưu**. Hệ thống chạy ngay và hiển thị kết quả: số dòng, tạo mới, cập nhật, bỏ qua, lỗi, và **lỗi theo từng dòng** (số dòng, mã SP, nội dung lỗi).
5. Sửa file theo lỗi rồi tạo đợt import mới (tắt *Chỉ kiểm tra*).

Quy tắc cần nhớ:

- Khi **cập nhật**, ô để trống = giữ nguyên giá trị cũ.
- Danh mục, bộ sưu tập, ảnh phải có sẵn. Nên **tải ảnh lên Thư viện media trước**, rồi điền tên file vào cột Ảnh.
- Tối đa **2000 dòng** mỗi đợt. Không đổi tên tiêu đề cột (có thể xoá cột không dùng).
- Mỗi đợt import lưu lại file gốc và người import trong **Lịch sử import**.

### B6. Thư viện media (ảnh, video)

Sản phẩm › Thư viện media › *Tạo mới* (hoặc kéo thả nhiều file):

- Nhận ảnh và video `mp4` / `webm`. Ảnh tự tạo các kích cỡ nhỏ (WebP) để web tải nhanh.
- Điền **Mô tả ảnh (alt)** – tốt cho SEO và người khiếm thị.
- Có thể chọn **điểm lấy nét** (focal point) để ảnh cắt đúng chủ thể.

### B7. Nội dung web

#### Trang chủ (Nội dung › Trang chủ)

Trang chủ được ghép từ các **khối**, thêm / xoá / kéo thả để đổi thứ tự:

| Khối | Dùng để |
|---|---|
| Hero (ảnh lớn đầu trang) | Ảnh nền / trình chiếu, tiêu đề, nút. |
| Banner | Băng quảng cáo, có **Hiển thị từ / Hiển thị đến** để tự bật – tắt theo thời gian. |
| Bộ sưu tập nổi bật | Chọn bộ sưu tập hoặc nhập tay. |
| Phong cách nội thất | Các ô phong cách. |
| Không gian | Mua theo không gian. |
| Sản phẩm nổi bật (tab) | Nhóm sản phẩm theo tab. |
| Bài viết cảm hứng | Bài viết mới nhất. |
| Câu chuyện thương hiệu | Đoạn giới thiệu kèm ảnh. |
| Kêu gọi hành động | Lời mời + nút (đặt lịch, Zalo…). |
| Văn bản | Đoạn nội dung tự do. |

#### Trang (Nội dung › Trang)

Trang tĩnh như giới thiệu, chính sách. Chọn **Loại trang**: *Trang thường* hoặc *Chính sách* (rồi chọn loại: Đổi trả, Bảo hành, Giao hàng & lắp đặt, Thanh toán, Mua hàng, Bảo mật dữ liệu, Khác). Nội dung dựng bằng khối.

#### Bài viết (Nội dung › Cảm hứng)

Tiêu đề, chuyên mục, tóm tắt, ảnh bìa (và ảnh bìa tách nền), nội dung, sản phẩm liên quan, tác giả, ngày đăng. Hiển thị ở `/cam-hung`.

#### Menu và Footer (Cấu hình web)

- **Menu điều hướng**: menu chính (nhãn + đường dẫn) và mega menu sản phẩm (nhóm, ảnh, mục con).
- **Chân trang**: giới thiệu ngắn, các cột liên kết, dòng bản quyền, mạng xã hội.

### B8. Bản nháp, xem trước, lịch sử phiên bản, thùng rác

Áp dụng cho Sản phẩm, Bộ sưu tập, Trang, Bài viết và Trang chủ.

- **Lưu nháp / Tự lưu**: Sản phẩm, Trang, Bài viết tự lưu nháp vài giây một lần khi đang sửa. Bản nháp **không** hiện cho khách.
- **Xuất bản**: bấm **Publish / Xuất bản** để đưa lên web. Muốn gỡ xuống thì chọn *Unpublish*.
- **Xem trước**:
  - Nút **Preview / Xem trước** mở website ở chế độ bản nháp. Góc dưới trái có thanh **"Đang xem bản nháp · Thoát"**, bấm *Thoát* để quay về bản công khai.
  - Tab **Live Preview** (Xem trực tiếp) hiện website bên cạnh form, cập nhật khi sửa.
- **Phiên bản**: tab **Versions** lưu tối đa 30 phiên bản mỗi bản ghi – xem lại, so sánh, khôi phục.
- **Thùng rác**: Sản phẩm, Bộ sưu tập, Trang, Bài viết khi xoá sẽ vào **Trash**, có thể khôi phục hoặc xoá hẳn.

### B9. Tiếng Việt / tiếng Anh

- Các ô có chữ (tên, mô tả, thông số, tiêu đề…) lưu riêng cho **Tiếng Việt** và **English**. Đổi ngôn ngữ đang sửa bằng ô chọn **Locale** ở góc trên form.
- Ô nào chưa nhập tiếng Anh sẽ tự dùng bản tiếng Việt.
- Giá, mã, ảnh, danh mục dùng chung cho hai ngôn ngữ.
- Hiện tại website công khai hiển thị **tiếng Việt**. Nội dung tiếng Anh đã nhập sẵn sẽ dùng khi bật trang tiếng Anh (`/en`), và đã dùng cho email gửi khách nước ngoài (xem [B13](#b13-email-tự-động)).

### B10. Khách hàng tiềm năng (Lead)

Bán hàng › Khách hàng tiềm năng. Lead đến từ form đặt lịch trên website, hoặc nhân viên tự tạo (khách gọi điện, Zalo, đến trực tiếp…).

Thông tin:

- **Loại yêu cầu**: Tư vấn, Báo giá, Đặt làm theo yêu cầu, Đặt lịch xem showroom.
- Họ tên, **số điện thoại** (10 số bắt đầu bằng 0), email, lời nhắn, sản phẩm (chọn trong hệ thống hoặc chữ khách nhập), ngày / giờ mong muốn.
- **Nguồn**: Website, Zalo, Facebook, Điện thoại, Khách đến trực tiếp, Khác.
- **Trạng thái**: Mới → Đã liên hệ → Đã hẹn → Đã đến showroom → Đã chốt (hoặc Đã huỷ).
- **Người phụ trách** (Admin giao). Sale tự tạo lead thì lead tự giao cho chính Sale đó.
- **Ngôn ngữ email cho khách**: Tiếng Việt / English.
- **Ghi chú chăm sóc**: mỗi lần liên hệ thêm một dòng; hệ thống tự ghi người ghi và thời gian. Sale chỉ thêm được, không sửa / xoá ghi chú cũ.
- **Lịch sử trạng thái**: tự ghi mỗi lần đổi trạng thái (từ → sang, ai đổi, lúc nào), không sửa tay được.

Mẹo: ô tìm kiếm tìm theo tên, số điện thoại, email; dùng *Filters* để lọc theo trạng thái, người phụ trách.

### B11. Lịch hẹn

Bán hàng › Lịch hẹn (mới nhất trước).

- Gắn với lead (nếu có), tên khách, số điện thoại, email (trống = lấy email của lead), **Thời gian hẹn**, sản phẩm, ghi chú.
- **Trạng thái**: Đã đặt, Đã xác nhận, Đã đến, Không đến, Đã huỷ.
- Khi chuyển lịch hẹn sang **Đã đến**, lead liên quan tự chuyển sang **Đã đến showroom**.
- Chuyển sang **Đã xác nhận** hoặc **Đã huỷ** → khách nhận email báo (nếu có email và sự kiện đang bật).

### B12. Đơn hàng

Bán hàng › Đơn hàng › *Tạo mới*:

1. **Mã đơn** tự sinh khi lưu, dạng `LF-YYMMDD-XXXX` (theo ngày giờ Việt Nam), không sửa được.
2. Chọn lead (nếu có), nhập **khách hàng**: họ tên, số điện thoại, email, địa chỉ giao hàng.
3. Thêm **dòng hàng**: chọn sản phẩm, mã biến thể (nếu có), số lượng. **Đơn giá** để trống sẽ tự lấy giá sản phẩm / biến thể (ưu tiên giá khuyến mãi); mô tả để trống sẽ lấy tên sản phẩm.
4. Nhập **Phí vận chuyển**, **Giảm giá** (chỉ Admin). **Thành tiền** và **Tổng cộng** tự tính khi lưu.
5. **Hình thức thanh toán**: Chuyển khoản, Tiền mặt, Thu hộ (COD). Với chuyển khoản: ghi **nội dung / mã chuyển khoản** và tải **ảnh chứng từ**.
6. **Thanh toán**: Chờ xác nhận → **Đã xác nhận** (hệ thống tự ghi người xác nhận và thời điểm) / Đã hoàn tiền.
7. **Trạng thái đơn**: Mới, Đang xử lý, Đang giao, Hoàn thành, Đã huỷ.

Email tự động: đơn mới → báo nhân viên + gửi xác nhận cho khách (kèm bảng sản phẩm và thông tin chuyển khoản); đổi trạng thái đơn / xác nhận thanh toán → báo khách.

### B13. Email tự động

Nhóm menu **Email** (chỉ Admin) gồm *Cấu hình email* và *Lịch sử email*.

#### Khi nào hệ thống gửi email

| Sự kiện | Người nhận |
|---|---|
| Đơn hàng mới | Nhân viên + khách |
| Đổi trạng thái đơn (mặc định: Đang giao, Hoàn thành, Đã huỷ) | Khách |
| Xác nhận thanh toán | Khách |
| Lead mới từ form website | Nhân viên + khách (nếu có email) |
| Lịch hẹn mới | Nhân viên + khách |
| Xác nhận / huỷ lịch hẹn | Khách |
| Giao người phụ trách | Sale được giao |

Email gửi chạy nền nên không làm chậm thao tác lưu. Email lỗi được tự gửi lại (tối đa 3 lần).

#### Cấu hình email (Email › Cấu hình email)

Tab **Người gửi & người nhận**:

- **Bật gửi email tự động** (công tắc tổng).
- **Tên / email người gửi**, **Email nhận phản hồi (Reply-To)**.
- **Email nội bộ nhận thông báo**: danh sách email, mỗi email có thể chỉ nhận một số loại (Đơn hàng / Lead / Lịch hẹn; trống = tất cả).
- **Gửi thêm cho mọi tài khoản Admin**, **Gửi thêm cho Sale phụ trách**.
- Nút **Gửi email thử**: nhập email và bấm để kiểm tra cấu hình.

Tab **Sự kiện & nội dung**:

- Bật / tắt từng loại email, chọn trạng thái nào thì gửi.
- Sửa **Tiêu đề** và **Lời mở đầu**. Dùng được biến như `{orderNumber}`, `{name}`, `{status}`, `{time}`, `{type}`.
- Đổi Locale sang **English** ở góc trên để sửa bản tiếng Anh (gửi cho khách chọn ngôn ngữ English). Email nội bộ luôn tiếng Việt.
- Có link **xem mẫu giao diện** email.

#### Lịch sử email (Email › Lịch sử email)

Mỗi email một dòng: người nhận, sự kiện, tiêu đề, bản ghi liên quan, **trạng thái** (Đang chờ gửi, Đã gửi, Đã đến hộp thư, Đã mở, Đã bấm link, Chậm phát, Bị trả về, Bị báo spam, Gửi lỗi, Bỏ qua), số lần mở / bấm link, số lần thử gửi, lỗi (nếu có), diễn biến chi tiết, và **xem lại nội dung** email đã gửi.

> Khi chưa cài khoá gửi mail (chế độ *Mock*), hệ thống không gửi thật nhưng email vẫn hiện trong Lịch sử email để xem nội dung. Phần cài đặt kỹ thuật (Resend, domain, webhook) xem `README.md`.

### B14. Thông tin showroom

Cấu hình web › **Thông tin showroom**:

| Tab | Nội dung |
|---|---|
| Doanh nghiệp | Tên thương hiệu, tên công ty, mã số thuế, thông báo trên thanh đầu trang. |
| Liên hệ | Số điện thoại (liền và dạng hiển thị), email, link Zalo, Facebook, Instagram. |
| Địa chỉ | Địa chỉ đầy đủ / ngắn, link Google Maps, toạ độ. |
| Giờ mở cửa | Giờ mở – đóng theo từng thứ (có ô *Nghỉ*), dòng hiển thị giờ mở cửa. Dùng để tính trạng thái "Đang mở cửa" và khung giờ đặt lịch. |
| Thanh toán | Ngân hàng, số tài khoản, chủ tài khoản, hướng dẫn nội dung chuyển khoản (hiển thị trong email xác nhận đơn). |

### B15. Nhật ký thao tác (Audit log)

Hệ thống › **Nhật ký thao tác** (chỉ Admin xem): mọi thao tác **Tạo / Sửa / Xoá** trên sản phẩm, danh mục, nội dung, lead, lịch hẹn, đơn hàng, người dùng, cấu hình… đều được ghi lại: thời gian, người thực hiện, đối tượng, ID bản ghi, chi tiết thay đổi. Không ai sửa hay xoá được nhật ký.

---

## C. Câu hỏi thường gặp

**Sửa sản phẩm rồi mà web chưa đổi?**
Kiểm tra đã bấm **Xuất bản** chưa – bản đang tự lưu chỉ là nháp.

**Sale không thấy lead / đơn hàng?**
Sale chỉ thấy bản ghi được giao cho mình. Admin mở bản ghi và chọn **Người phụ trách**.

**Sale không sửa được giá?**
Đúng theo phân quyền: chỉ Admin sửa giá, đơn giá, phí ship, giảm giá.

**Import Excel báo lỗi danh mục / ảnh không tồn tại?**
Tạo danh mục hoặc tải ảnh lên Thư viện media trước; xem tên đúng ở sheet `DanhMuc` của file mẫu tải mới nhất.

**Khách không nhận được email?**
Mở Email › Lịch sử email, xem trạng thái dòng email đó: *Gửi lỗi* / *Bị trả về* có ghi lý do; *Bỏ qua* thường do sự kiện đang tắt. Thử **Gửi email thử** trong Cấu hình email.

**Lỡ xoá sản phẩm / bài viết?**
Vào danh sách tương ứng › **Trash** để khôi phục. Lỡ sửa sai thì vào tab **Versions** để khôi phục phiên bản cũ.

---

*Ghi chú: nếu muốn xem hướng dẫn này ngay trên website (ví dụ trang `/wiki` hoặc một mục trong admin), có thể làm tiếp từ chính file này.*
