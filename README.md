# Website mới Linh's Furniture – Trang chủ hướng C

Mã nguồn trang chủ theo brief (8 section): Hero · Bộ sưu tập nổi bật · Khám phá theo phong cách · Mua theo không gian · Sản phẩm nổi bật · Cảm hứng · Câu chuyện thương hiệu · Footer. Kèm header (mega menu, menu điện thoại dạng ngăn kéo), nút liên hệ nổi (Zalo · Gọi · Đặt lịch), popup đặt lịch xem showroom, trạng thái mở cửa tự tính theo giờ Việt Nam, SEO (metadata, JSON-LD FurnitureStore, sitemap, robots).

Công nghệ: Next.js 15 (App Router) + React 19 + TypeScript + CSS thuần, Payload CMS 3 (admin tại `/admin`) + PostgreSQL, font Playfair Display & Be Vietnam Pro (có đủ dấu tiếng Việt).

## Chạy trên máy Windows

1. Cài **Node.js 20 LTS** tại https://nodejs.org (chọn bản LTS, bấm Next đến hết).
2. Giải nén file zip vào `C:\Web_Noi_That_Moi` (để thư mục `src`, `public`, `package.json` nằm ngay trong đó).
3. Mở **Command Prompt** hoặc **PowerShell**, chạy:

```
cd C:\Web_Noi_That_Moi
npm install
npm run dev
```

4. Mở trình duyệt vào http://localhost:3000

Bản chạy thật (nhanh hơn): `npm run build` rồi `npm start`.

## Chạy local kèm CMS (Payload + Postgres)

Yêu cầu: Node.js 20+ (khuyên dùng 22), Docker Desktop (hoặc Postgres 16 cài sẵn).

```bash
cp .env.example .env          # rồi sửa PAYLOAD_SECRET, PAYLOAD_PREVIEW_SECRET
npm install
npm run db:up                 # bật Postgres trong Docker (cổng 5432)
npm run seed                  # (tuỳ chọn) nạp dữ liệu mẫu từ src/data + tạo tài khoản admin/sale
npm run dev
```

- Website: http://localhost:3000
- Admin: http://localhost:3000/admin (nếu không seed, lần đầu vào sẽ được tạo tài khoản admin đầu tiên)
- Tài khoản seed: `admin@linhfurniture.local` / `admin123` và `sale@linhfurniture.local` / `sale123` (chỉ dùng cho dev)
- Ở dev, Payload tự tạo/cập nhật bảng (`PAYLOAD_DB_PUSH=true`). Ảnh upload lưu ở thư mục `./media`.
- Sau khi sửa schema trong `src/payload/**`: `npm run generate:types` (sinh `src/payload-types.ts`) và `npm run generate:importmap` nếu thêm component admin.
- Dừng DB: `npm run db:down` (dữ liệu vẫn giữ trong volume `pgdata`).

Không có Docker: tạo database `noithat` trong Postgres của máy và sửa `DATABASE_URL` trong `.env`.

## Chạy toàn bộ bằng Docker (web + database)

```bash
cp .env.example .env                              # điền PAYLOAD_SECRET, PAYLOAD_PREVIEW_SECRET
docker compose up -d --build                      # build image và chạy → http://localhost:3000
docker compose --profile tools run --rm seed      # lần đầu (DB trống): tạo bảng + dữ liệu demo
```

- `app`: bản production (Next standalone), ảnh upload lưu ở `./media` (mount vào container).
- `db`: Postgres 17, dữ liệu ở volume `noithat_pgdata` (dùng chung với container `noithat-db` cũ nếu có).
- Build lại sau khi sửa code: `docker compose up -d --build app`. Xem log: `docker compose logs -f app`.
- Bản production không tự tạo bảng: sau khi đổi schema hãy chạy lại lệnh `seed` ở trên (nó chạy Payload ở chế độ development để đồng bộ bảng) hoặc dùng migration.
- Đổi image Node nếu máy không tải được `node:22-alpine`: `docker compose build --build-arg NODE_IMAGE=node:22-slim`.

### Cấu trúc CMS

```
src/payload.config.ts            Cấu hình Payload: DB, ngôn ngữ VI/EN, S3/R2, collections, globals
src/payload/collections/         Sản phẩm, Danh mục, Bộ sưu tập, Media, Trang, Bài viết,
                                 Lead, Lịch hẹn, Đơn hàng, Người dùng, Nhật ký thao tác
src/payload/globals/             Thông tin showroom, Trang chủ (khối), Menu, Footer
src/payload/blocks/              Các khối dựng trang chủ / trang
src/payload/access/              Phân quyền Admin / Sale
src/payload/hooks/auditLog.ts    Ghi nhật ký mọi thay đổi
src/payload/seed/                Script nạp dữ liệu mẫu
src/payload/import/              Import sản phẩm từ Excel (file mẫu, đọc file, tạo/cập nhật)
src/app/(frontend)/              Website (giao diện cũ, giữ nguyên)
src/app/(payload)/               Admin + REST/GraphQL API của Payload (/admin, /api/...)
src/app/(frontend)/api/booking   Form đặt lịch → tạo Lead + Lịch hẹn trong CMS
src/app/(frontend)/api/preview   Xem trước bản nháp từ admin (draft mode)
```

### Import sản phẩm từ Excel

- Admin → Sản phẩm → **Import từ Excel** (hoặc menu *Lịch sử import*). Tải **file mẫu** tại `/api/product-imports/template` (sheet `SanPham` để điền, `HuongDan` giải thích từng cột, `DanhMuc` liệt kê danh mục / bộ sưu tập hiện có).
- Mỗi lần tải file lên là một **đợt import**: file .xlsx gốc được lưu lại (`media/imports/`, hoặc S3 prefix `imports/` khi bật S3) cùng kết quả: số dòng tạo mới / cập nhật / bỏ qua / lỗi và lỗi theo từng dòng.
- Khớp sản phẩm theo **Mã sản phẩm**; chế độ: tạo mới + cập nhật, chỉ tạo mới, chỉ cập nhật. Khi cập nhật, ô trống = giữ nguyên. Có tuỳ chọn *Chỉ kiểm tra* (không ghi dữ liệu) và *Lưu bản nháp*.
- Danh mục, bộ sưu tập, ảnh (tên file trong Thư viện media) phải có sẵn; tối đa 2000 dòng mỗi đợt.

### Phân quyền

- **Admin**: toàn quyền, cấu hình web, giá, phân công lead/đơn cho Sale.
- **Sale**: chỉ xem/cập nhật lead, lịch hẹn, đơn hàng được giao cho mình; không sửa giá, không sửa nội dung/cấu hình web, không xoá.

### Database production (Neon Postgres) và migration

Production dùng Neon Postgres (region `ap-southeast-1`, chuỗi **pooled**). Schema được quản lý bằng migration trong `src/migrations/`, không dùng `push`.

- `.env` (không commit): `DATABASE_URL=<chuỗi pooled của Neon>`, `PAYLOAD_DB_PUSH=false`.
- Chạy migration: `npm run migrate`; xem trạng thái: `npm run migrate:status`.
- Sau khi sửa schema trong `src/payload/**`: `npm run migrate:create <ten-thay-doi>` (chạy với DB đã ở migration mới nhất), commit file sinh ra trong `src/migrations/`, rồi `npm run migrate` trên production.
- DB dev đang dùng `push` thì không cần migrate. Nếu muốn chạy migration lên một DB dev đã được push trước đó, Payload sẽ hỏi xác nhận; nên dùng DB trống.
- Vercel: đặt `DATABASE_URL`, `PAYLOAD_SECRET`, `PAYLOAD_PREVIEW_SECRET`, `NEXT_PUBLIC_SERVER_URL`, `PAYLOAD_DB_PUSH=false` trong Environment Variables, và Build Command = `npm run ci` (chạy migration rồi mới build).
- Ảnh: điền các biến `S3_*` (Cloudflare R2) để ảnh tự lưu lên R2.

## Cấu trúc thư mục

```
public/images/          Ảnh (WebP) – thay bằng ảnh chụp mới, giữ nguyên tên file hoặc sửa trong src/data
src/app/(frontend)/layout.tsx      Khung chung: font, SEO, JSON-LD, header, footer, nút liên hệ, popup đặt lịch
src/app/(frontend)/page.tsx        Trang chủ – ghép các section
src/app/(frontend)/globals.css     Toàn bộ giao diện (màu, chữ, bố cục, responsive)
src/app/(frontend)/api/booking     API nhận lịch hẹn → tạo Lead + Lịch hẹn trong CMS
src/app/sitemap.ts      Sitemap tự sinh
src/app/robots.ts       robots.txt
src/components/         Header, Footer, các section, popup đặt lịch, nút liên hệ nổi
src/data/site.ts        Thông tin doanh nghiệp, giờ mở cửa, menu, mega menu
src/data/home.ts        Nội dung trang chủ: bộ sưu tập, phong cách, không gian, sản phẩm, bài viết
src/lib/hours.ts        Tính trạng thái mở cửa theo múi giờ Asia/Ho_Chi_Minh
```

## Sửa nội dung nhanh

- Hotline, địa chỉ, MST, giờ mở cửa, link Zalo/Facebook: `src/data/site.ts`
- Sản phẩm nổi bật, bộ sưu tập, ảnh từng ô: `src/data/home.ts`
- Màu thương hiệu: đầu file `src/app/globals.css` (biến `--jade`, `--terra`…)

## Còn để giữ chỗ

- `[GIÁ]`, ưu đãi trên thanh đầu trang, đánh giá Google, logo Bộ Công Thương.
- Ảnh đang lấy tạm từ web cũ; nhiều ô cần ảnh phối cảnh mới theo danh sách chụp.
- Các link danh mục, sản phẩm, bài viết trỏ tới đường dẫn của các trang sẽ làm tiếp (hiện ra trang 404 thân thiện).

## Bước tiếp theo (theo bảng module)

1. Gắn Payload CMS: chuyển `src/data/*` thành collection/global trong admin (sản phẩm, danh mục, trang chủ theo khối, cài đặt doanh nghiệp, lịch hẹn).
2. Trang danh mục, chi tiết sản phẩm, đặt làm, showroom, cảm hứng, giới thiệu, liên hệ, chính sách.
3. Song ngữ /vi/ – /en/ với hreflang.
4. Nối API đặt lịch vào CMS + thông báo Zalo/email cho nhân viên; Google Analytics 4 (sự kiện Zalo, gọi, đặt lịch).
