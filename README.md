# VinaSoft — Phần mềm quản lý cửa hàng tạp hóa (bản mới)

Bản dựng lại hiện đại của VINASOFT cho **cửa hàng tạp hóa**, tập trung vào **giao diện/UX**.
Đây là **bản demo toàn cảnh**: khung giao diện đầy đủ các module với dữ liệu mẫu (hàng tạp hóa:
đồ uống, bánh kẹo, thực phẩm khô, sữa, gia vị, hóa phẩm), để đánh giá trải nghiệm trước khi đi sâu từng phần.

> ⚠️ Hoàn toàn tách biệt với app cũ (`D:\vinasoft`). Không dùng chung, không đụng code cũ.

## Công nghệ

- **React 19 + TypeScript + Vite** — nhanh, gọn
- **Tailwind CSS v4** — hệ thống thiết kế nhất quán
- **React Router** — điều hướng
- **Recharts** — biểu đồ
- **lucide-react** — icon

## Chạy thử

```bash
npm install
npm run dev      # mở http://localhost:5173
npm run build    # build production + kiểm tra type
```

## Các module trong demo

Cấu trúc menu bám theo app VINASOFT cũ, **giữ toàn bộ TRỪ** các phần đã loại (nhập/xuất hàng,
chi phí, thẻ KH, nhân viên, lịch, tin nhắn, email/SMS, giảm giá, đổi tiền tệ, dữ liệu online,
Admin, cân điện tử, chỉ dẫn, F6…). Tiền tệ: **Kč (Czech koruna)**. Phím tắt giữ lại: **Ctrl+Z**.

**Đa ngôn ngữ:** Tiếng Việt 🇻🇳 / Tiếng Séc 🇨🇿 — đổi bằng công tắc cờ ở thanh trên cùng hoặc trong
Cài đặt → Ngôn ngữ. Lưu lựa chọn vào `localStorage`. Cơ chế ở `src/lib/i18n.tsx` (dùng tiếng Việt
làm khóa gốc, map sang tiếng Séc; chuỗi chưa dịch tự fallback về tiếng Việt).

| Module | Đường dẫn | Phím tắt | Mô tả |
|--------|-----------|----------|-------|
| Bán hàng (POS) | `/pos` | — | Quét mã vạch / chọn hàng, giỏ hàng, thanh toán (VAT theo từng mặt hàng) |
| Hàng hóa | `/goods` | **Ctrl+Z** | Bảng hàng hóa đầy đủ trường thật (mã vạch, giá lẻ/sỉ, VAT, ĐVT, cọc vỏ chai, xuất xứ, tồn tối thiểu, hàng yêu thích) |
| Liệt kê tổng thu | `/revenue` | — | Tổng kết két theo ngày (theo bảng `kasa`): tiền mặt, không tiền mặt, lợi nhuận, mang đi, hủy |
| Cài đặt | `/settings` | — | Cửa hàng, máy in, thuế, sao lưu |

### Dữ liệu hàng hóa thật

`src/lib/goods-data.ts` được **sinh tự động** từ dữ liệu thật của app cũ (`zbozi.txt`, bản dump
đọc được mới nhất 2025-02-22 — các bản 2026 bị mã hóa AES). Hiện nạp **toàn bộ ~6.231 mặt hàng**
có giá hợp lệ (lọc từ 102.327 dòng; ~96k dòng giá = 0 nên bỏ). Script trích: `tmp/zbozi_extract.mjs`
(`PER_CAT = Infinity`).

Để UI không treo với dữ liệu lớn: trang **Hàng hóa** có **phân trang** (40/trang); màn **POS** chỉ
render tối đa 60 thẻ và dựa vào tìm kiếm/quét mã vạch. Khi chuyển sang dữ liệu thật quy mô lớn nên
chuyển goods-data sang **SQLite (qua Tauri)** + danh sách ảo hóa thay vì nhúng vào bundle.

## Tuân thủ pháp lý (Cộng hòa Séc)

Cập nhật theo luật hiện hành (5/2026):

- **EET (báo cáo doanh thu điện tử): đã bãi bỏ** từ 1/1/2023 (zákon č. 458/2022 Sb. hủy zákon č.
  112/2016 Sb.). Hiện **không bắt buộc** fiscalization, không cần chứng nhận máy/phần mềm, không
  gửi dữ liệu doanh thu về cơ quan thuế. App **không** triển khai EET.
- **EET 2.0 (dự kiến 1/1/2027):** chính phủ đã duyệt dự luật tái lập (đang trong quá trình lập
  pháp, có thể đổi). Phạm vi tối thiểu dự kiến ghi nhận: ID người nộp thuế, ngày/giờ, số thứ tự,
  cơ sở (provozovna), số tiền — và cả thanh toán thẻ/QR/không tiền mặt; **in hóa đơn không bắt
  buộc**. Mô hình giao dịch nên chuẩn bị sẵn các trường này (chưa nối kết nối thực tế).
- **VAT (DPH):** từ 1/1/2024 chỉ còn **cơ bản 21%**, **giảm 12%** (gộp 15%/10% cũ) và **0%**. Dữ
  liệu sản phẩm đã đổi **15% → 12%**; các hằng số mức thuế ở `lib/vat.ts`.
- **Giá đã gồm VAT:** giá niêm yết là giá s DPH → thuế **tách từ trên xuống** (daň shora), không
  cộng thêm. Xem `lib/vat.ts` (`taxFromGross`, `computeTotals`).
- **Làm tròn tiền mặt:** haléř đã bãi bỏ → tổng tiền mặt làm tròn về **koruna nguyên**; chênh lệch
  làm tròn **không tính vào cơ sở thuế** (POS có dòng "Làm tròn" + bảng kê DPH theo từng mức).
- **Hóa đơn (zjednodušený daňový doklad ≤ 10.000 Kč):** chỉ cần tổng tiền + mức thuế. *Việc tồn:*
  chưa có màn in/preview hóa đơn đầy đủ trường (tên/IČO/DIČ cửa hàng, số thứ tự, ngày giờ, bảng kê DPH).

## Cấu trúc

```
src/
  components/   Layout (sidebar + topbar), ui.tsx, ThemeToggle, LanguageSwitcher
  pages/        POS / Goods / Revenue / Settings
  lib/          format.ts (Kč, ngày giờ), i18n.tsx, theme.tsx, vat.ts (DPH), mock.ts, goods-data.ts
  index.css     design system (theme sáng/tối, màu thương hiệu, component class)
```

## Lộ trình đóng gói thành app desktop (.exe) với Tauri

Demo hiện chạy trên trình duyệt. Để ra file cài đặt Windows:

1. Cài Rust: https://rustup.rs (kèm Visual Studio Build Tools / MSVC)
2. `npm install -D @tauri-apps/cli` rồi `npx tauri init` (trỏ `frontendDist` về `dist`, `devUrl` về `http://localhost:5173`)
3. `npx tauri dev` để chạy như app native, `npx tauri build` để xuất `.exe`/`.msi`

Phần giao diện React giữ nguyên — chỉ thêm lớp vỏ Tauri.

## Bước tiếp theo (gợi ý)

- Kết nối dữ liệu thật (SQLite cục bộ qua Tauri, hoặc API)
- Hoàn thiện luồng thanh toán, in hóa đơn
- Đa chi nhánh, đồng bộ