# Rawela Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Setup ulang Rawela di atas Laravel 13 React starter kit terbaru, lalu bangun semua layar frontend dari desain pen.dev (desktop + mobile) memakai data dummy. Backend asli (DB, OTP WhatsApp, Midtrans) dikerjakan di rencana terpisah nanti.

**Architecture:** Setiap layar adalah halaman Inertia yang menerima props. Untuk sekarang props diisi oleh `App\Support\Demo` (array PHP statis) dari route closure di `routes/web.php`; nanti backend tinggal mengganti sumber props tanpa menyentuh React. Logika kecil di frontend (format rupiah, promo, nomor HP, countdown) ditaruh sebagai fungsi murni di `resources/js/lib/` supaya bisa dites tanpa DOM.

**Tech Stack:** Laravel 13 · Inertia 3 · React 19 · TypeScript · Tailwind v4 · shadcn/ui (bawaan starter kit) · Wayfinder · Fortify · vite-plus (`vp`) · PHPUnit 12 · MySQL (Laragon) · PHP 8.6.

**Spec:** Desain di pen.dev `homecare.pen` (`file:///C:/Users/Faris%20Rizky%20R/.pencil/documents/f59bf72f-cb27-45bc-b980-6792f84f6a50/homecare.pen`). Baca frame lewat `mcp__pencil__execute` (`Get(id, visitor)` + `TakeScreenshot(id, "detail")`). Frame ID:

| Layar | Desktop (1440) | Mobile (375) |
|---|---|---|
| Design System / Komponen | `Yctnq` / `BXhIY` | — |
| Landing | `BGCAq` | `AXVso` |
| Masuk | `N8986` | `zeCEI` |
| Verifikasi OTP | `fIo8x` | `EHUyN` |
| Daftar | `m6s4o` | `sGk3h` |
| Booking — Jadwal | `K5nzY3` | `xi7XO` |
| Booking — Pembayaran | `F8McvO` | `pwPhZ` |
| Tracking Pesanan | `v6jAyo` | `hq3TF` |
| Dashboard Pengguna | `yRdz1` | `CtDqR` |
| Dashboard Admin | `o9dF1q` | — (desktop saja; di mobile cukup tidak rusak) |

Copy teks, angka, ikon (lucide), spacing, dan radius diambil langsung dari frame — jangan dikarang.

## Global Constraints

- **Jangan pernah menjalankan `git commit` atau `git push`.** Setiap task diakhiri dengan memberi user nama commit; user yang commit. Tunggu user selesai commit sebelum task berikutnya.
- PHP: `/c/laragon/bin/php/php-8.6.1-nts-Win32-vs16-x64` (taruh di depan `PATH` di setiap shell). Composer: `php -d error_reporting=0 /c/laragon/bin/composer/composer.phar`.
- PHP 8.6 tidak punya `pdo_sqlite`: test memakai MySQL database `rawela_testing` (diset di `phpunit.xml`).
- Bahasa UI: Bahasa Indonesia, sesuai teks di pen.dev.
- Token warna = skala default Tailwind: primary = `blue` (utama `blue-800` #1E40AF), netral = `slate`, success `green-700`/`green-100`, warning `amber-700`/`amber-100`, danger `red-700`/`red-100`, danger-solid `red-600`, info `blue-700`/`blue-100`, rating `amber-500`. Tidak ada hex mentah di komponen — pakai token.
- Font: Figtree (judul, 600/700), Noto Sans (isi, 400/500/600). Radius: sm 8, md 12, lg 16, xl 24, full.
- Tombol berbentuk pil, semibold: L h52 px28 16px · M h44 px20 16px · S h36 px14 14px. Varian: primary, secondary, outline, ghost, danger, inverse.
- Input h48 px16 16px radius md; focus border primary-800 + glow biru; error border red-600 + ikon `circle-alert`.
- Tema terang saja (desain tidak punya mode gelap): default appearance `light`.
- Animasi: halus dan singkat (150–400ms, ease-out), semua mati saat `prefers-reduced-motion: reduce`.
- Format rupiah persis seperti desain: `Rp185.000` (tanpa spasi), diskon `−Rp27.750` (tanda minus U+2212). Tanggal: `Sel, 22 Des 2026`. Jam: `09.00 WIB`.
- Tidak menambah dependency npm/composer kecuali yang disebut di task.
- Lebar 375px tidak boleh ada scroll horizontal di halaman mana pun.

## Review Focus

1. **Layar 375px** — teks panjang (nama perawat, alamat) harus wrap/truncate, tidak membuat scroll horizontal. Tes: checklist visual di Task 4–10 pada viewport 375 dan 1440.
2. **Pilihan tanggal/jam/perawat/pembayaran dengan keyboard** — harus bisa dipilih pakai Tab + panah/Spasi dan terbaca screen reader sebagai radio. Tes: di Task 6 dan 7, opsi dibuat dari `RadioGroup` semantik (`role="radio"`, `aria-checked`), dicek dengan `read_page`.
3. **Tempel kode OTP 6 digit** — paste "123456" harus mengisi semua kotak. Tes: Task 5 memakai `input-otp` bawaan starter kit (sudah mendukung paste), dicek manual.
4. **Nomor HP diketik dengan format berbeda** (`0812-3456-7890`, `62812…`, `+62 812…`) — semua harus diterima dan dinormalisasi. Tes: `normalizePhone` di Task 5.
5. **Kode promo ditulis huruf kecil / berspasi** (` sehat15 `) — harus tetap valid. Tes: `applyPromo` di Task 7.

---

## File Structure

```
routes/web.php                         # semua route halaman Rawela (closure → Inertia::render)
app/Support/Demo.php                   # data dummy (satu-satunya sumber props sampai backend dibuat)
resources/css/app.css                  # token Rawela + animasi
resources/js/types/rawela.ts           # tipe props bersama
resources/js/lib/format.ts             # formatRupiah, formatTanggal
resources/js/lib/phone.ts              # normalizePhone
resources/js/lib/booking.ts            # sumFees, applyPromo, formatCountdown
resources/js/lib/*.test.ts             # test fungsi murni (vp test)
resources/js/components/rawela/        # komponen khusus Rawela (logo, header, footer, stepper, dll.)
resources/js/layouts/site-layout.tsx       # header + footer marketing
resources/js/layouts/auth-brand-layout.tsx # panel brand kiri + form kanan
resources/js/layouts/booking-layout.tsx    # top bar + stepper + kolom ringkasan
resources/js/layouts/dashboard-layout.tsx  # sidebar Rawela + main
resources/js/pages/welcome.tsx
resources/js/pages/auth/{masuk,verifikasi-otp,daftar}.tsx
resources/js/pages/booking/{jadwal,pembayaran}.tsx
resources/js/pages/tracking.tsx
resources/js/pages/akun/dashboard.tsx
resources/js/pages/admin/dashboard.tsx
tests/Feature/Pages/*Test.php          # test route → komponen + props
```

## Shared Interfaces

`resources/js/types/rawela.ts` (dibuat di Task 3, dipakai semua task sesudahnya). PHP `Demo` mengembalikan array dengan key yang sama persis (camelCase).

```ts
export type Service = { slug: string; name: string; description: string; icon: string; duration: string; price: number };
export type Nurse = { id: number; name: string; title: string; photo: string | null; rating: number; reviews: number; experienceYears: number; specialties: string[] };
export type Testimonial = { name: string; city: string; rating: number; quote: string };
export type Faq = { question: string; answer: string };
export type TimeSlot = { time: string; period: 'pagi' | 'siang'; available: boolean };
export type Fee = { label: string; amount: number | null; note?: string }; // amount null → tampil note ("Gratis"/"Termasuk")
export type BookingSummary = { service: Service; patient: string; date: string; time: string; nurse: string; address: string; fees: Fee[] };
export type PaymentMethod = { id: 'qris' | 'va' | 'card'; label: string; description: string };
export type VisitStatus = 'scheduled' | 'on_the_way' | 'in_progress' | 'done' | 'cancelled';
export type Visit = { code: string; service: string; nurse: string; date: string; time: string; status: VisitStatus; amount: number };
export type Patient = { id: number; name: string; age: number; relation: string };
export type TrackingStep = { label: string; description: string; time: string | null; state: 'done' | 'current' | 'upcoming' };
export type AdminStat = { label: string; value: string; delta: string; trend: 'up' | 'down'; icon: string };
export type AdminAlert = { title: string; description: string; tone: 'warning' | 'danger' | 'info' };
export type Order = { code: string; patient: string; service: string; nurse: string | null; date: string; status: VisitStatus; amount: number };
```

Tanggal di props selalu ISO `YYYY-MM-DD`; jam `HH:mm`. Formatting hanya di frontend.

---

### Task 1: Setup ulang Laravel 13 React starter kit

**Files:**
- Create: seluruh isi starter kit di `C:\laragon\www\rawela` (folder kini hanya berisi `.git` dan `docs/`)
- Modify: `.env`, `.env.example`, `phpunit.xml`, `package.json`
- Test: `resources/js/lib/smoke.test.ts` (sementara, dihapus di Task 3)

**Interfaces:**
- Produces: project yang lolos `php artisan test`, `npm run build`, `npm run types:check`, `npx vp test`.

- [ ] **Step 1:** Starter kit sudah dibuat di `C:\Users\Faris Rizky R\AppData\Local\Temp\claude\s\383636634704\scratchpad\rk` (dari `composer create-project laravel/react-starter-kit rk --stability=dev`). Jika folder itu hilang, buat ulang dengan perintah yang sama. Salin isinya (termasuk dotfile, tanpa `.git`) ke `C:\laragon\www\rawela`: `cp -a rk/. /c/laragon/www/rawela/` lalu pastikan `.git` rawela tidak tertimpa (rk tidak punya `.git`).
- [ ] **Step 2:** `composer install`, `npm install`, `cp .env.example .env`, `php artisan key:generate`.
- [ ] **Step 3:** `.env` dan `.env.example`: `APP_NAME=Rawela`, `APP_URL=http://rawela.test`, `DB_CONNECTION=mysql`, `DB_DATABASE=rawela`, `DB_USERNAME=root`, `DB_PASSWORD=`. `phpunit.xml`: `DB_CONNECTION=mysql`, `DB_DATABASE=rawela_testing`. Buat kedua database (utf8mb4) jika belum ada; `php artisan migrate`.
- [ ] **Step 4:** Tulis `resources/js/lib/smoke.test.ts` berisi `import { expect, test } from 'vite-plus/test'; test('vp test jalan', () => expect(1 + 1).toBe(2));`. Tambah script `"test": "vp test run"` di `package.json`. Jika import `vite-plus/test` tidak ada, cek dokumentasi paket `vite-plus` di `node_modules/vite-plus` untuk entry test yang benar; jangan menambah vitest terpisah.
- [ ] **Step 5:** Verifikasi: `php artisan test` → semua PASS; `npm test` → 1 passed; `npm run build` dan `npm run types:check` → tanpa error. `php artisan serve` → `/` dan `/login` HTTP 200.
- [ ] **Step 6:** Berhenti. Beri user nama commit: `chore: setup ulang Laravel 13 + Inertia 3 React starter kit`.

### Task 2: Design system Rawela

**Files:**
- Modify: `resources/css/app.css`, `vite.config.ts` (font), `resources/views/app.blade.php` (favicon), `resources/js/app.tsx` (warna progress `#1E40AF`), `resources/js/hooks/use-appearance.tsx` (default `light`)
- Modify: `resources/js/components/ui/{button,input,label,checkbox,badge,card}.tsx`, `resources/js/components/input-error.tsx`
- Modify: `resources/js/components/app-logo-icon.tsx`, `resources/js/components/app-logo.tsx`
- Create: `public/favicon.svg` (hapus `public/favicon.ico` bawaan dan referensinya)

**Interfaces:**
- Produces (dipakai semua task berikut):
  - Utility Tailwind: `bg/text/border-primary-{50,100,200,500,700,800,900,950}`, `text-success|warning|danger|info`, `bg-success-bg|warning-bg|danger-bg|info-bg`, `bg-danger-solid`, `text-rating`, `bg-page`, `bg-subtle`, `bg-inverse`, `font-heading`, `animate-page-in`, `--ease-out-soft`.
  - `<Button variant="default|secondary|outline|ghost|destructive|link|inverse" size="sm|default|lg|icon">`.
  - `<Badge variant="default|secondary|outline|success|warning|danger|info">` (h28, pil, 13px).
  - `<AppLogoIcon />`: SVG 24×24 path `M4.5 20.5V12a7.5 7.5 0 0 1 15 0v8.5M12 12.5V18M9.25 15.25h5.5`, stroke `currentColor` 2.2, round caps.
  - `<AppLogo />`: tile `bg-primary-800` 32px radius sm + teks "Rawela" Figtree bold `text-primary-800`.

- [ ] **Step 1:** Tulis ulang token di `app.css` sesuai Global Constraints, petakan variabel shadcn (`--primary` #1e40af, `--secondary` #eff6ff/#1e40af, `--background` #f8fafc, `--foreground` #0f172a, `--muted-foreground` #475569, `--border` #e2e8f0, `--input` #cbd5e1, `--ring` #1e40af, `--destructive` #dc2626, `--radius` 12px, sidebar-primary/accent sama). `h1–h4` → `font-heading`. Tambah keyframe `page-in` (opacity 0→1, translateY 8px→0, 0.4s `cubic-bezier(0.22,1,0.36,1)`), `scroll-behavior: smooth`, dan blok `prefers-reduced-motion` yang mematikan animasi/transisi.
- [ ] **Step 2:** `vite.config.ts`: ganti `bunny('Instrument Sans', …)` dengan `bunny('Figtree', { weights: [600, 700] })` dan `bunny('Noto Sans', { weights: [400, 500, 600] })`; `--font-sans` Noto Sans, `--font-heading` Figtree.
- [ ] **Step 3:** Samakan komponen ui dengan frame Komponen `BXhIY` (ukuran di Global Constraints). Tombol: `transition` warna/bayangan/transform 200ms + `active:scale-[0.97]`. Input: `aria-invalid` → border merah. Checkbox 22px. `InputError`: ikon `CircleAlert` 16px + teks 13px medium `text-danger`, `role="alert"`, animasi fade-in.
- [ ] **Step 4:** Logo, favicon (`rect` rx8 #1E40AF + mark putih), default appearance `light`.
- [ ] **Step 5:** Verifikasi: `npm run build`, `npm run types:check`, `npx vp check`, `php artisan test` lolos. Buka `/login` dan `/dashboard` (akun seeder `test@example.com` / `password`) di browser 1440px: tombol pil biru, input 48px dengan glow saat fokus, logo Rawela di sidebar.
- [ ] **Step 6:** Berhenti. Nama commit: `feat(ui): terapkan design system Rawela (warna, font, komponen, logo, animasi)`.

### Task 3: Fondasi data dummy, format, dan layout situs

**Files:**
- Create: `app/Support/Demo.php`, `resources/js/types/rawela.ts`, `resources/js/lib/format.ts`, `resources/js/lib/format.test.ts`
- Create: `resources/js/components/rawela/{site-header,site-footer,mobile-sticky-cta,section-heading,reveal}.tsx`, `resources/js/layouts/site-layout.tsx`
- Modify: `resources/js/app.tsx` (layout resolver), `routes/web.php`
- Delete: `resources/js/lib/smoke.test.ts`
- Test: `resources/js/lib/format.test.ts`

**Interfaces:**
- Produces:
  - `formatRupiah(amount: number): string` → `formatRupiah(185000) === 'Rp185.000'`, `formatRupiah(0) === 'Rp0'`.
  - `formatTanggal(iso: string, opts?: { weekday?: boolean }): string` → `formatTanggal('2026-12-22', { weekday: true }) === 'Sel, 22 Des 2026'`, `formatTanggal('2026-12-18') === '18 Des 2026'`. Nama hari/bulan Indonesia tiga huruf; jangan bergantung pada `Intl` locale browser (hasilnya beda antar platform) — pakai array sendiri.
  - `formatJam(hhmm: string): string` → `formatJam('09:00') === '09.00 WIB'`.
  - `App\Support\Demo` dengan method statis `services(): array`, `nurses(): array`, `testimonials(): array`, `faqs(): array`, `timeSlots(): array`, `bookingSummary(): array`, `paymentMethods(): array`, `trackingSteps(): array`, `userDashboard(): array`, `adminDashboard(): array` — isi diambil dari teks pen.dev; bentuk sesuai Shared Interfaces. Method diisi bertahap oleh task yang memakainya.
  - `<SiteLayout>`: header (logo, nav ke anchor `#layanan #cara-kerja #harga #faq`, tombol "Masuk" + "Pesan sekarang"), footer; di bawah `md` header menjadi navbar mobile dengan `Sheet` menu.
  - `<Reveal as? delay?>`: membungkus section, fade-in + naik 12px saat masuk viewport (IntersectionObserver, sekali saja); tanpa animasi saat reduced-motion.
  - `<MobileStickyCta href label price?>`: bar bawah fixed, hanya `< md`.
  - Resolver layout di `app.tsx`: `welcome` → `SiteLayout`; `auth/masuk|auth/verifikasi-otp|auth/daftar` → `null` (halaman memakai `AuthBrandLayout` sendiri); `booking/*`, `tracking` → `null`; `akun/*`, `admin/*` → `null`; sisanya tetap seperti bawaan.

- [ ] **Step 1: Tulis test gagal** `format.test.ts` dengan assertion persis di atas plus `formatRupiah(1250000) === 'Rp1.250.000'`.
- [ ] **Step 2:** `npm test` → FAIL (modul tidak ada).
- [ ] **Step 3:** Implementasi `format.ts`; hapus `smoke.test.ts`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Buat `rawela.ts`, kerangka `Demo.php`, komponen header/footer/sticky CTA/reveal/section-heading dari frame `BGCAq` (Header Wrap, Footer Wrap) dan `AXVso` (Mobile Navbar, Mobile Sticky CTA). Resolver layout di `app.tsx`.
- [ ] **Step 6:** Verifikasi `npm run build`, `npm run types:check`, `npx vp check`.
- [ ] **Step 7:** Berhenti. Nama commit: `feat: tambah data dummy, helper format, dan layout situs Rawela`.

### Task 4: Landing page

**Files:**
- Modify: `resources/js/pages/welcome.tsx`, `routes/web.php`, `app/Support/Demo.php` (`services`, `nurses`, `testimonials`, `faqs`)
- Create: `resources/js/components/rawela/landing/{hero,trust-strip,services-section,how-it-works,nurses-section,pricing-section,testimonials-section,faq-section,cta-section}.tsx`
- Test: `tests/Feature/Pages/LandingPageTest.php`

**Interfaces:**
- Consumes: `SiteLayout`, `Reveal`, `SectionHeading`, `formatRupiah`, tipe `Service | Nurse | Testimonial | Faq`.
- Produces: route `GET /` name `home` → `Inertia::render('welcome', ['services' => Demo::services(), 'nurses' => Demo::nurses(), 'testimonials' => Demo::testimonials(), 'faqs' => Demo::faqs()])`.

- [ ] **Step 1: Test gagal** `test_landing_renders_with_demo_data`: `$this->get('/')->assertOk()->assertInertia(fn (Assert $p) => $p->component('welcome')->has('services', 7)->where('services.0.name', 'Perawatan luka')->where('services.0.price', 185000)->has('nurses', 3)->has('testimonials')->has('faqs'))`. (7 layanan = daftar di Harga Section; jumlah perawat sesuai frame Tenaga Medis Section — sesuaikan angka 3 jika frame berbeda.)
- [ ] **Step 2:** `php artisan test --filter=LandingPageTest` → FAIL.
- [ ] **Step 3:** Isi `Demo::services/nurses/testimonials/faqs` dari teks frame `BGCAq`; ubah route `/`.
- [ ] **Step 4:** Test → PASS.
- [ ] **Step 5:** Bangun section sesuai `BGCAq` (desktop) dan `AXVso` (mobile), urutan: Hero, Trust Strip, Layanan (`#layanan`), Cara Kerja (`#cara-kerja`), Tenaga Medis, Harga (`#harga`), Testimoni, FAQ (`#faq`, pakai `Collapsible` bawaan; item pertama terbuka; ikon chevron berputar 200ms), CTA, lalu footer dari layout. Tiap section dibungkus `Reveal`. Kartu layanan/perawat: hover naik 2px + bayangan (200ms). Foto/ilustrasi: pakai blok warna/inisial seperti di desain — jangan ambil gambar dari internet.
- [ ] **Step 6:** Cek di browser 1440 dan 375 (`resize_window`): tidak ada scroll horizontal (`document.documentElement.scrollWidth <= innerWidth`), tata letak cocok dengan screenshot frame, sticky CTA hanya di mobile.
- [ ] **Step 7:** Berhenti. Nama commit: `feat(landing): bangun landing page Rawela sesuai desain`.

### Task 5: Layar masuk, verifikasi OTP, daftar

**Files:**
- Create: `resources/js/layouts/auth-brand-layout.tsx`, `resources/js/pages/auth/{masuk,verifikasi-otp,daftar}.tsx`, `resources/js/lib/phone.ts`, `resources/js/lib/phone.test.ts`
- Modify: `routes/web.php`
- Test: `resources/js/lib/phone.test.ts`, `tests/Feature/Pages/AuthPagesTest.php`

**Interfaces:**
- Produces:
  - `normalizePhone(input: string): string | null` — buang spasi/tanda hubung/titik/kurung; terima awalan `0`, `62`, `+62`; hasil `+62` + 9–12 digit yang diawali `8`; selain itu `null`.
  - Route (guest, tanpa backend): `GET /masuk` name `masuk` → `auth/masuk`; `GET /verifikasi-otp` name `otp` → `auth/verifikasi-otp` dengan prop `phone` (dari query `?phone=`, default `+6281234567890`); `GET /daftar` name `daftar` → `auth/daftar`. Route Fortify `/login`, `/register` bawaan tetap ada sampai backend.
  - `<AuthBrandLayout title description>`: panel brand kiri (overlay biru, logo, copy, 3 proof: "± 2 jam", "1.200+", "4,9/5") + kolom form kanan; panel disembunyikan di bawah `lg`.
- [ ] **Step 1: Test gagal** `phone.test.ts`: `'0812-3456-7890'` → `'+6281234567890'`; `'62 812 3456 7890'` → `'+6281234567890'`; `'+6281234567890'` → sama; `'(0812) 3456.7890'` → `'+6281234567890'`; `'021555123'` → `null`; `'08123'` → `null`; `''` → `null`.
- [ ] **Step 2:** `npm test` → FAIL. **Step 3:** implementasi. **Step 4:** PASS.
- [ ] **Step 5: Test gagal** `AuthPagesTest`: tiga route mengembalikan 200 dengan komponen yang benar; `/verifikasi-otp?phone=%2B6281111111111` → `where('phone', '+6281111111111')`. Jalankan → FAIL, tambah route → PASS.
- [ ] **Step 6:** Bangun tiga halaman dari `N8986/zeCEI`, `fIo8x/EHUyN`, `m6s4o/sGk3h`. Form memakai `useForm` lokal tanpa submit ke server: Masuk → validasi `normalizePhone`, jika valid `router.visit(otp({ query: { phone } }))`, jika tidak tampilkan `InputError` "Nomor HP tidak valid". OTP → komponen `input-otp` bawaan (6 kotak), countdown kirim ulang 60 detik, tombol "Verifikasi" aktif saat 6 digit terisi lalu ke `/akun` (route dibuat di Task 9; sampai saat itu 404 itu wajar). Daftar → field nama, usia (number 1–120), nomor HP, alamat (textarea), checkbox persetujuan; validasi di sisi klien, sukses → ke OTP.
- [ ] **Step 7:** Cek 1440 dan 375; paste `123456` di OTP mengisi semua kotak; Tab berpindah antar field dengan urutan logis.
- [ ] **Step 8:** Berhenti. Nama commit: `feat(auth): tambah layar masuk, verifikasi OTP, dan daftar`.

### Task 6: Booking — Jadwal

**Files:**
- Create: `resources/js/layouts/booking-layout.tsx`, `resources/js/components/rawela/booking/{booking-stepper,summary-card,option-card}.tsx`, `resources/js/pages/booking/jadwal.tsx`, `resources/js/lib/booking.ts`, `resources/js/lib/booking.test.ts`
- Modify: `routes/web.php`, `app/Support/Demo.php` (`timeSlots`, `bookingSummary`, `nurses` dipakai ulang)
- Test: `resources/js/lib/booking.test.ts`, `tests/Feature/Pages/BookingPagesTest.php`

**Interfaces:**
- Produces:
  - `sumFees(fees: Fee[]): number` — jumlah `amount` non-null (diskon disimpan negatif).
  - `<BookingLayout step={1|2|3} summary={BookingSummary} discount?={number}>`: top bar (logo, "Bantuan", tombol "Simpan & keluar"), stepper 3 langkah (Jadwal · Pembayaran · Selesai — ambil label dari frame), kolom kiri `children`, kolom kanan `SummaryCard` sticky (di mobile pindah ke bawah / bar ringkas sesuai `xi7XO`).
  - `<OptionCard name value checked onChange>`: kartu pilihan berbasis `<input type="radio">` tersembunyi + label (aksesibel), state terpilih border primary-800 + bg primary-50, transisi 150ms.
  - Route `GET /booking/jadwal` name `booking.jadwal` → `booking/jadwal` dengan props `dates` (7 tanggal ISO mulai `2026-12-22`), `timeSlots`, `nurses`, `summary`.
- [ ] **Step 1: Test gagal** `booking.test.ts`: `sumFees([{label:'Perawatan luka',amount:185000},{label:'Transport',amount:null,note:'Gratis'},{label:'Promo',amount:-27750}]) === 157250`; `sumFees([]) === 0`.
- [ ] **Step 2–4:** FAIL → implementasi → PASS.
- [ ] **Step 5: Test gagal** `BookingPagesTest::test_jadwal`: komponen `booking/jadwal`, `has('dates', 7)`, `where('summary.service.name','Perawatan luka')`, `where('summary.patient','Hendra Wijaya, 64 th')`. FAIL → route + Demo → PASS.
- [ ] **Step 6:** Bangun halaman dari `K5nzY3` / `xi7XO`: kartu tanggal (radio), jam kelompok Pagi / Siang & sore (slot `available:false` disabled), tenaga medis (OptionCard + rating), tombol Kembali/Lanjut. Pilihan disimpan di state lokal dan memperbarui `SummaryCard`. "Lanjut" → `/booking/pembayaran`.
- [ ] **Step 7:** Cek 1440 dan 375; opsi bisa dipilih dengan keyboard (`read_page` menunjukkan role radio + checked).
- [ ] **Step 8:** Berhenti. Nama commit: `feat(booking): tambah langkah pilih jadwal`.

### Task 7: Booking — Pembayaran

**Files:**
- Create: `resources/js/pages/booking/pembayaran.tsx`
- Modify: `resources/js/lib/booking.ts`, `resources/js/lib/booking.test.ts`, `routes/web.php`, `app/Support/Demo.php` (`paymentMethods`), `tests/Feature/Pages/BookingPagesTest.php`

**Interfaces:**
- Consumes: `BookingLayout`, `OptionCard`, `SummaryCard`, `sumFees`, `formatRupiah`.
- Produces:
  - `applyPromo(code: string, subtotal: number): { valid: boolean; discount: number; message: string }` — trim + uppercase; `SEHAT15` → diskon `Math.round(subtotal * 0.15)`, message `'SEHAT15 terpasang · hemat Rp27.750'` (pakai `formatRupiah`); kode lain → `{ valid:false, discount:0, message:'Kode promo tidak ditemukan' }`; string kosong → `{ valid:false, discount:0, message:'' }`.
  - `formatCountdown(seconds: number): string` → `formatCountdown(1721) === '28:41'`, `formatCountdown(0) === '00:00'`, nilai negatif → `'00:00'`.
  - Route `GET /booking/pembayaran` name `booking.pembayaran` → props `paymentMethods`, `summary`, `holdSeconds` (1721).
- [ ] **Step 1: Test gagal** untuk `applyPromo(' sehat15 ', 185000)` → `{valid:true, discount:27750, message:'SEHAT15 terpasang · hemat Rp27.750'}`, `applyPromo('XYZ', 185000).valid === false`, `applyPromo('', 185000).message === ''`, dan tiga kasus `formatCountdown`.
- [ ] **Step 2–4:** FAIL → implementasi → PASS.
- [ ] **Step 5: Test gagal** `test_pembayaran`: komponen benar, `has('paymentMethods', 3)`, `where('holdSeconds', 1721)`. FAIL → route → PASS.
- [ ] **Step 6:** Bangun dari `F8McvO` / `pwPhZ`: catatan timer (countdown berjalan tiap detik), metode pembayaran (OptionCard), kode promo (input + tombol "Pakai", hasil dengan animasi fade), checkbox persetujuan, tombol "Bayar" disabled sampai metode dipilih + persetujuan dicentang. Total di ringkasan memakai `sumFees` + diskon promo. "Bayar" → `/tracking` (dummy).
- [ ] **Step 7:** Cek 1440 dan 375.
- [ ] **Step 8:** Berhenti. Nama commit: `feat(booking): tambah langkah pembayaran dengan kode promo`.

### Task 8: Tracking pesanan

**Files:**
- Create: `resources/js/pages/tracking.tsx`, `resources/js/components/rawela/tracking/{route-map,tracking-timeline}.tsx`
- Modify: `routes/web.php`, `app/Support/Demo.php` (`trackingSteps`), `tests/Feature/Pages/TrackingPageTest.php`

**Interfaces:**
- Produces: route `GET /tracking` name `tracking` → `tracking` dengan props `order` (`Visit`), `nurse` (`Nurse`), `steps` (`TrackingStep[]`), `eta` (string, dari frame).
- [ ] **Step 1: Test gagal** `test_tracking`: komponen `tracking`, `has('steps')`, tepat satu step `state === 'current'` (cek via `->where('steps', fn ($s) => collect($s)->where('state','current')->count() === 1)`). FAIL → route + Demo → PASS.
- [ ] **Step 2:** Bangun dari `v6jAyo` / `hq3TF`: peta ilustrasi dari blok/taman seperti desain (div/SVG, bukan peta sungguhan), penanda perawat berdenyut pelan (animasi `pulse` lembut), kartu perawat (telepon/chat), timeline (`Timeline Item`) dengan step current ber-highlight.
- [ ] **Step 3:** Cek 1440 dan 375.
- [ ] **Step 4:** Berhenti. Nama commit: `feat(tracking): tambah halaman lacak kunjungan`.

### Task 9: Dashboard pengguna

**Files:**
- Create: `resources/js/layouts/dashboard-layout.tsx`, `resources/js/components/rawela/dashboard/{dashboard-sidebar,sidebar-item,visit-status-badge}.tsx`, `resources/js/pages/akun/dashboard.tsx`
- Modify: `routes/web.php`, `app/Support/Demo.php` (`userDashboard`), `tests/Feature/Pages/UserDashboardTest.php`

**Interfaces:**
- Produces:
  - `<DashboardLayout nav={NavItem[]} user={{ name: string; subtitle: string }} badge?={string}>` — sidebar 280px (logo, item nav, kartu bantuan opsional, profil di bawah); di bawah `lg` sidebar menjadi `Sheet` dengan tombol menu di header. Dipakai ulang di Task 10.
  - `<VisitStatusBadge status={VisitStatus}>` — peta: scheduled→info "Terjadwal", on_the_way→warning "Dalam perjalanan", in_progress→info "Berlangsung", done→success "Selesai", cancelled→danger "Dibatalkan" (cocokkan label dengan frame).
  - Route `GET /akun` name `akun.dashboard` → `akun/dashboard` dengan props `user`, `activeVisit` (`Visit | null`), `upcoming` (`Visit[]`), `patients` (`Patient[]`), `history` (`Visit[]`).
- [ ] **Step 1: Test gagal** `test_user_dashboard`: komponen benar, `has('upcoming', 2)`, `has('patients', 2)`, `has('history', 3)`, `where('patients.0.name','Hendra Wijaya')`. FAIL → route + Demo → PASS.
- [ ] **Step 2:** Bangun dari `yRdz1` / `CtDqR`: kunjungan aktif (tombol "Lacak" ke `/tracking`), kunjungan mendatang, pasien saya (+ tambah pasien), riwayat (tabel di desktop, kartu di mobile). Jika `activeVisit` null atau daftar kosong, tampilkan empty state singkat (bukan blok kosong).
- [ ] **Step 3:** Cek 1440 dan 375; cek juga empty state dengan sementara mengosongkan prop di Demo lalu kembalikan.
- [ ] **Step 4:** Berhenti. Nama commit: `feat(akun): tambah dashboard pengguna`.

### Task 10: Dashboard admin

**Files:**
- Create: `resources/js/pages/admin/dashboard.tsx`, `resources/js/components/rawela/admin/{stat-card,revenue-chart,orders-table}.tsx`
- Modify: `routes/web.php`, `app/Support/Demo.php` (`adminDashboard`), `tests/Feature/Pages/AdminDashboardTest.php`

**Interfaces:**
- Consumes: `DashboardLayout`, `VisitStatusBadge`, `formatRupiah`, `formatTanggal`.
- Produces: route `GET /admin` name `admin.dashboard` → `admin/dashboard` dengan props `stats` (`AdminStat[]`, 4), `revenue` (`{ label: string; amount: number }[]`, sesuai jumlah bar di frame), `alerts` (`AdminAlert[]`, 3), `orders` (`Order[]`).
- [ ] **Step 1: Test gagal** `test_admin_dashboard`: komponen benar, `has('stats', 4)`, `has('alerts', 3)`, `has('orders')`. FAIL → route + Demo → PASS.
- [ ] **Step 2:** Bangun dari `o9dF1q`: 8 item nav (Ringkasan aktif), chip "Admin", stat card, grafik batang dengan CSS (tinggi bar = persentase dari nilai maksimum, animasi tumbuh dari bawah 400ms, `title` berisi nilai rupiah), kartu tindakan, tabel pesanan (scroll horizontal hanya di dalam kartu tabel pada layar sempit).
- [ ] **Step 3:** Cek 1440; cek 375 tidak rusak dan halaman tidak scroll horizontal.
- [ ] **Step 4:** Berhenti. Nama commit: `feat(admin): tambah dashboard admin`.

### Task 11: Review akhir & rapikan

**Files:**
- Modify: hanya file yang perlu diperbaiki dari temuan review.

- [ ] **Step 1:** Jalankan semua: `php artisan test`, `npm test`, `npm run types:check`, `npx vp check`, `npm run build` — semua hijau.
- [ ] **Step 2:** Jalur klik penuh di browser 375 dan 1440: `/` → Pesan sekarang → `/masuk` → `/verifikasi-otp` → `/akun` → Pesan baru → `/booking/jadwal` → `/booking/pembayaran` → `/tracking`; lalu `/admin`. Catat dan perbaiki yang rusak.
- [ ] **Step 3:** Pastikan link "Pesan sekarang" / "Masuk" / "Lacak" / "Pesan baru" mengarah ke route di atas (pakai fungsi Wayfinder dari `@/routes`), tidak ada link `#` mati selain yang memang tidak punya halaman.
- [ ] **Step 4:** Whole-branch review (superpowers:requesting-code-review) atas semua perubahan sejak commit Task 1.
- [ ] **Step 5:** Berhenti. Nama commit (jika ada perbaikan): `fix: rapikan temuan review frontend`.
