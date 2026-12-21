<?php

namespace App\Support;

/**
 * Satu-satunya sumber data dummy Rawela sampai backend tersedia.
 * Setiap task menambah method yang dibutuhkannya; bentuk data mengikuti resources/js/types/rawela.ts.
 */
final class Demo
{
    /** Urutan dan harga mengikuti "Harga Section" landing page. */
    /** Akun Google yang baru saja masuk (sebelum ada Socialite). */
    public static function googleAccount(): array
    {
        return ['name' => 'Rina Kartika', 'email' => 'rina.kartika@gmail.com'];
    }

    public static function services(): array
    {
        return [
            ['slug' => 'perawatan-luka', 'name' => 'Perawatan luka', 'description' => 'Pembersihan dan ganti balutan luka operasi, diabetes, atau luka bakar ringan.', 'image' => '/images/layanan-perawatan-luka.webp', 'duration' => '45–60 menit · per kunjungan', 'price' => 185000],
            ['slug' => 'infus-vitamin', 'name' => 'Infus vitamin', 'description' => 'Pemasangan infus vitamin atau cairan sesuai resep dokter, dipantau sampai selesai.', 'image' => '/images/layanan-infus.webp', 'duration' => '90–120 menit · termasuk cairan', 'price' => 350000],
            ['slug' => 'injeksi-im-iv', 'name' => 'Injeksi IM/IV', 'description' => 'Injeksi IM/IV dengan obat dari resep Anda.', 'image' => '/images/layanan-infus.webp', 'duration' => '± 20 menit · obat dari resep Anda', 'price' => 150000],
            ['slug' => 'fisioterapi', 'name' => 'Fisioterapi', 'description' => 'Latihan gerak pasca stroke, operasi lutut, atau nyeri punggung oleh fisioterapis.', 'image' => '/images/layanan-fisioterapi.webp', 'duration' => '60 menit · per sesi', 'price' => 275000],
            ['slug' => 'home-visit-dokter', 'name' => 'Home visit dokter', 'description' => 'Dokter umum memeriksa, memberi diagnosis, dan resep di rumah Anda.', 'image' => '/images/layanan-home-visit-dokter.webp', 'duration' => '30–45 menit · termasuk resep digital', 'price' => 250000],
            ['slug' => 'cek-lab', 'name' => 'Cek lab di rumah', 'description' => 'Ambil sampel darah untuk gula, kolesterol, asam urat, dan lainnya. Hasil via WhatsApp.', 'image' => '/images/layanan-cek-lab.webp', 'duration' => 'Mulai dari 1 parameter', 'price' => 120000],
            ['slug' => 'perawat-lansia', 'name' => 'Perawat lansia', 'description' => 'Pendampingan harian: mandi, makan, minum obat, dan cek tanda vital.', 'image' => '/images/layanan-perawat-lansia.webp', 'duration' => '8 jam · per hari', 'price' => 450000],
        ];
    }

    public static function nurses(): array
    {
        return [
            ['id' => 1, 'name' => 'dr. Anisa Putri', 'title' => 'Dokter umum', 'photo' => null, 'rating' => 4.9, 'reviews' => 312, 'experienceYears' => 8, 'str' => 'STR 3171-2019-0042', 'area' => 'Jakarta Selatan', 'availability' => 'Tersedia hari ini · 14.00, 16.30'],
            ['id' => 2, 'name' => 'Ners Budi Santoso, S.Kep', 'title' => 'Perawat luka', 'photo' => '/images/perawat-budi-santoso.webp', 'rating' => 4.9, 'reviews' => 208, 'experienceYears' => 6, 'str' => 'STR 3174-2018-1187', 'area' => 'Jakarta Selatan', 'availability' => 'Tersedia hari ini · 09.00, 13.00'],
            ['id' => 3, 'name' => 'Rina Maharani, S.Ft', 'title' => 'Fisioterapis', 'photo' => '/images/fisioterapis-rina-maharani.webp', 'rating' => 4.8, 'reviews' => 164, 'experienceYears' => 5, 'str' => 'STR 3275-2020-0316', 'area' => 'Bekasi', 'availability' => 'Tersedia besok · 08.00, 10.00'],
        ];
    }

    /** Dua perawat pilihan di frame Jadwal berbeda dari kartu landing; Budi dipakai ulang dari nurses(). */
    public static function scheduleNurses(): array
    {
        return [
            self::nurses()[1],
            ['id' => 4, 'name' => 'Ners Siti Aminah, S.Kep', 'title' => 'Perawat luka & lansia', 'photo' => null, 'rating' => 4.9, 'reviews' => 341, 'experienceYears' => 9, 'str' => 'STR 3171-2015-0921', 'area' => 'Jakarta Selatan', 'availability' => 'Tersedia hari ini'],
            ['id' => 5, 'name' => 'Ners Dimas Pratama, A.Md.Kep', 'title' => 'Perawat umum', 'photo' => null, 'rating' => 4.7, 'reviews' => 96, 'experienceYears' => 4, 'str' => 'STR 3174-2021-0458', 'area' => 'Jakarta Selatan', 'availability' => 'Tersedia hari ini'],
        ];
    }

    /** 7 hari di frame Jadwal: 22 Des = hari ini, 25 Des penuh. */
    public static function bookingDates(): array
    {
        return array_map(
            fn (int $day) => ['date' => sprintf('2026-12-%02d', $day), 'available' => $day !== 25, 'today' => $day === 22],
            range(22, 28),
        );
    }

    public static function timeSlots(): array
    {
        $open = ['07:00' => 'pagi', '08:00' => 'pagi', '09:00' => 'pagi', '10:00' => 'pagi', '13:00' => 'siang', '14:00' => 'siang'];
        $full = ['15:00' => 'siang', '16:00' => 'siang'];

        return [
            ...array_map(fn ($t, $p) => ['time' => $t, 'period' => $p, 'available' => true], array_keys($open), $open),
            ...array_map(fn ($t, $p) => ['time' => $t, 'period' => $p, 'available' => false], array_keys($full), $full),
        ];
    }

    /** Biaya tanpa promo; Task Pembayaran menambah baris SEHAT15 lewat prop discount. */
    public static function bookingSummary(mixed $tanggal = null, mixed $jam = null, ?int $perawat = null): array
    {
        $service = self::services()[0];

        // Pilihan tidak valid (tidak ada / penuh) diam-diam jatuh ke default.
        $dateOk = collect(self::bookingDates())->contains(fn ($d) => $d['date'] === $tanggal && $d['available']);
        $timeOk = collect(self::timeSlots())->contains(fn ($t) => $t['time'] === $jam && $t['available']);
        $nurse = collect(self::scheduleNurses())->firstWhere('id', $perawat) ?? self::scheduleNurses()[0];

        return [
            'service' => $service,
            'orderCode' => 'RW-20512',
            'serviceMeta' => '45–60 menit · alat steril',
            'subtitle' => 'Bapak Hendra Wijaya (64 th) · Kemang, Jakarta Selatan',
            'subtitleShort' => 'Bapak Hendra Wijaya · Kemang, Jaksel',
            'patient' => 'Hendra Wijaya, 64 th',
            'date' => $dateOk ? $tanggal : '2026-12-22',
            'time' => $timeOk ? $jam : '09:00',
            'nurse' => explode(',', $nurse['name'])[0],
            'nurseId' => $nurse['id'],
            'address' => 'Jl. Kemang Raya No. 12, Jaksel',
            'fees' => [
                ['label' => 'Perawatan luka', 'amount' => $service['price']],
                ['label' => 'Transport', 'amount' => null, 'note' => 'Gratis'],
                ['label' => 'Alat medis dasar', 'amount' => null, 'note' => 'Termasuk', 'hideOnMobile' => true],
            ],
        ];
    }

    /** Metode pembayaran; `shortDescription` = teks versi mobile di pen. */
    public static function paymentMethods(): array
    {
        return [
            ['id' => 'qris', 'label' => 'QRIS', 'description' => 'GoPay, OVO, DANA, ShopeePay, m-banking', 'shortDescription' => 'GoPay, OVO, DANA, dll.'],
            ['id' => 'va', 'label' => 'Virtual Account', 'description' => 'BCA · Mandiri · BNI · BRI'],
            ['id' => 'card', 'label' => 'Kartu debit/kredit', 'description' => 'Visa · Mastercard · JCB'],
        ];
    }

    public static function testimonials(): array
    {
        return [
            ['name' => 'Rina Kartika', 'city' => 'Bekasi', 'service' => 'Perawatan luka', 'rating' => 5, 'quote' => 'Perawatnya datang tepat waktu dan menjelaskan cara merawat luka Bapak setelah operasi. Kami jadi tidak perlu bolak-balik ke rumah sakit.'],
            ['name' => 'Andi Hartono', 'city' => 'Depok', 'service' => 'Fisioterapi', 'rating' => 5, 'quote' => 'Ibu saya pasca stroke. Fisioterapis datang 2 kali seminggu, sekarang Ibu sudah bisa jalan ke teras sendiri. Laporannya rapi tiap sesi.'],
            ['name' => 'Dewi Susanti', 'city' => 'Tangerang Selatan', 'service' => 'Home visit dokter', 'rating' => 4.8, 'quote' => 'Anak demam tinggi jam 9 malam, dokter sampai sebelum jam 11. Resepnya langsung dikirim ke apotek terdekat.'],
        ];
    }

    /** Jawaban 2–5 tidak ada di frame; disusun dari kalimat pen lain (hero, CTA, ringkasan booking, catatan paket). */
    public static function faqs(): array
    {
        return [
            ['question' => 'Apakah tenaga medis membawa peralatan sendiri?', 'answer' => 'Ya. Setiap kunjungan sudah termasuk alat medis dasar dan bahan habis pakai steril sesuai layanan yang dipesan.'],
            ['question' => 'Berapa lama perawat tiba setelah pesanan dikonfirmasi?', 'answer' => 'Rata-rata ± 2 jam. Pesan sebelum pukul 18.00, tenaga medis tiba di hari yang sama.'],
            ['question' => 'Apakah bisa memesan untuk orang tua yang tinggal di kota lain?', 'answer' => 'Bisa, selama alamat pasien berada di Jabodetabek. Layanan setiap hari 07.00–21.00.'],
            ['question' => 'Bagaimana jika saya perlu mengubah jadwal kunjungan?', 'answer' => 'Gratis ubah jadwal atau batal hingga 2 jam sebelum kunjungan.'],
            ['question' => 'Apakah biaya bisa diklaim ke asuransi?', 'answer' => 'Bisa klaim asuransi swasta. Kami kirim kuitansi dan laporan medis untuk reimbursement.'],
        ];
    }

    /** Pesanan yang dilacak = pesanan RW-20512 dari Pembayaran (nominal setelah promo SEHAT15). */
    public static function trackingOrder(): array
    {
        return ['code' => 'RW-20512', 'service' => 'Perawatan luka', 'nurse' => 'Ners Budi Santoso', 'date' => '2026-12-22', 'time' => '09:00', 'status' => 'on_the_way', 'amount' => 157250];
    }

    /** Teks ETA di frame tracking; versi mobile menghilangkan " lagi". */
    public static function trackingEta(): string
    {
        return '09.00 · 18 menit lagi';
    }

    /** Info perjalanan & kunjungan yang tampil di frame tracking (bukan bagian Visit/Nurse). */
    public static function trackingTrip(): array
    {
        return [
            'route' => '4,2 km lewat Jl. Ampera Raya',
            'vehicle' => 'Motor Honda Vario · B 4821 SKN',
            'patient' => 'Hendra Wijaya, 64 th',
            'address' => 'Jl. Kemang Raya No. 12, Jakarta Selatan',
            'addressShort' => 'Jl. Kemang Raya No. 12',
            'notes' => 'Pagar hitam, bel di sebelah kiri pintu',
            'payment' => 'QRIS · Rp157.250 · Lunas',
        ];
    }

    /** Lima langkah timeline; tepat satu `current`. Untuk step current, `time` = chip ETA. */
    public static function trackingSteps(): array
    {
        return [
            ['label' => 'Pembayaran berhasil', 'description' => 'Sen, 21 Des · 20.14', 'time' => null, 'state' => 'done'],
            ['label' => 'Tenaga medis ditugaskan', 'description' => 'Ners Budi Santoso · 08.05', 'time' => null, 'state' => 'done'],
            ['label' => 'Dalam perjalanan', 'description' => 'Berangkat 08.31', 'time' => 'Tiba ± 18 menit', 'state' => 'current'],
            ['label' => 'Sedang berlangsung', 'description' => 'Perkiraan mulai 09.00', 'time' => null, 'state' => 'upcoming'],
            ['label' => 'Selesai', 'description' => 'Laporan kunjungan dikirim via WhatsApp', 'time' => null, 'state' => 'upcoming'],
        ];
    }

    /** Dashboard pengguna (frame "Dashboard Pengguna"): profil Rina Kartika; kunjungan aktif = pesanan yang dilacak. */
    public static function userDashboard(): array
    {
        $order = self::trackingOrder();

        return [
            'user' => ['name' => 'Rina Kartika', 'subtitle' => '0812-8890-1123'],
            'dateLine' => 'Selasa, 22 Desember 2026 · 2 kunjungan minggu ini',
            // Jam WIB dari server untuk sapaan, supaya render server dan klien sama.
            'hour' => (int) now('Asia/Jakarta')->format('G'),
            'activeVisit' => [...$order, 'patient' => 'Bapak Hendra Wijaya', 'address' => 'Jl. Kemang Raya No. 12', 'paid' => true, 'eta' => 'Ners Budi tiba ± 18 menit'],
            'upcoming' => [
                ['code' => 'RW-20498', 'service' => 'Fisioterapi', 'nurse' => 'Rina Maharani, S.Ft', 'patient' => 'Ibu Sri Lestari', 'patientShort' => 'Ibu Sri Lestari', 'date' => '2026-12-24', 'time' => '08:00', 'status' => 'scheduled', 'amount' => 275000, 'paid' => true],
                ['code' => 'RW-20503', 'service' => 'Cek lab di rumah', 'nurse' => '', 'patient' => 'Bapak Hendra Wijaya', 'patientShort' => 'Pak Hendra', 'date' => '2026-12-26', 'time' => '07:00', 'status' => 'scheduled', 'amount' => 120000, 'paid' => false],
            ],
            'patients' => [
                ['id' => 1, 'name' => 'Hendra Wijaya', 'age' => 64, 'relation' => 'Ayah', 'note' => 'Diabetes tipe 2 · pasca operasi lutut'],
                ['id' => 2, 'name' => 'Sri Lestari', 'age' => 61, 'relation' => 'Ibu', 'note' => 'Pasca stroke · fisioterapi rutin'],
            ],
            'history' => [
                ['code' => 'RW-20377', 'service' => 'Perawatan luka', 'nurse' => 'Ners Budi Santoso', 'patient' => 'Bapak Hendra', 'date' => '2026-12-18', 'time' => '09:00', 'status' => 'done', 'amount' => 185000],
                ['code' => 'RW-20341', 'service' => 'Fisioterapi', 'nurse' => 'Rina Maharani, S.Ft', 'patient' => 'Ibu Sri', 'date' => '2026-12-15', 'time' => '08:00', 'status' => 'done', 'amount' => 275000],
                ['code' => 'RW-20299', 'service' => 'Home visit dokter', 'nurse' => 'dr. Anisa Putri', 'patient' => 'Bapak Hendra', 'date' => '2026-12-11', 'time' => '14:00', 'status' => 'done', 'amount' => 250000],
            ],
        ];
    }

    /** Dashboard admin (frame "Dashboard Admin"), Selasa 22 Desember 2026. */
    public static function adminDashboard(): array
    {
        return [
            'dateLine' => 'Selasa, 22 Desember 2026 · diperbarui 08.42',
            'stats' => [
                ['label' => 'Pendapatan bulan ini', 'value' => 'Rp248,6 jt', 'delta' => '12,4% dari Nov', 'trend' => 'up', 'icon' => 'arrow-up'],
                ['label' => 'Pesanan hari ini', 'value' => '46', 'delta' => '8 dari kemarin', 'trend' => 'up', 'icon' => 'arrow-up'],
                ['label' => 'Tenaga medis bertugas', 'value' => '38 / 52', 'delta' => '73% kapasitas', 'trend' => 'up', 'icon' => 'activity'],
                ['label' => 'Rating rata-rata', 'value' => '4,87', 'delta' => '0,1 dari Nov', 'trend' => 'up', 'icon' => 'arrow-up'],
            ],
            // Jumlah pesanan per hari (batang grafik "Pesanan 7 hari terakhir").
            'revenue' => [
                ['label' => 'Rab 16', 'amount' => 38],
                ['label' => 'Kam 17', 'amount' => 42],
                ['label' => 'Jum 18', 'amount' => 40],
                ['label' => 'Sab 19', 'amount' => 51],
                ['label' => 'Min 20', 'amount' => 47],
                ['label' => 'Sen 21', 'amount' => 44],
                ['label' => 'Sel 22', 'amount' => 46],
            ],
            'alerts' => [
                ['title' => '3 pesanan belum ditugaskan', 'description' => 'Jadwal paling awal 10.30 · Infus & injeksi', 'tone' => 'warning', 'action' => 'Tugaskan'],
                ['title' => '2 pembayaran gagal', 'description' => 'Hubungi pasien sebelum 12.00', 'tone' => 'danger', 'action' => 'Lihat'],
                ['title' => 'STR 2 perawat habis bulan ini', 'description' => 'Ners Dimas P. · Ners Yuni A.', 'tone' => 'info', 'action' => 'Ingatkan'],
            ],
            'orders' => [
                ['code' => 'RW-20512', 'patient' => 'Hendra Wijaya', 'service' => 'Perawatan luka', 'nurse' => 'Ners Budi Santoso', 'date' => '2026-12-22', 'time' => '09:00', 'status' => 'on_the_way', 'amount' => 185000],
                ['code' => 'RW-20511', 'patient' => 'Sri Lestari', 'service' => 'Fisioterapi', 'nurse' => 'Rina Maharani, S.Ft', 'date' => '2026-12-22', 'time' => '08:00', 'status' => 'in_progress', 'amount' => 275000],
                ['code' => 'RW-20509', 'patient' => 'Ahmad Fauzi', 'service' => 'Infus & injeksi', 'nurse' => null, 'date' => '2026-12-22', 'time' => '10:30', 'status' => 'assigned', 'amount' => 210000],
                ['code' => 'RW-20508', 'patient' => 'Maria Wulandari', 'service' => 'Home visit dokter', 'nurse' => null, 'date' => '2026-12-22', 'time' => '13:00', 'status' => 'paid', 'amount' => 250000],
                ['code' => 'RW-20506', 'patient' => 'Bambang Sutrisno', 'service' => 'Cek lab di rumah', 'nurse' => null, 'date' => '2026-12-22', 'time' => '14:00', 'status' => 'unpaid', 'amount' => 120000],
                ['code' => 'RW-20503', 'patient' => 'Lina Marlina', 'service' => 'Perawat lansia', 'nurse' => 'Ners Yuni A.', 'date' => '2026-12-22', 'time' => '07:00', 'status' => 'done', 'amount' => 320000],
            ],
        ];
    }

    public static function adminOrders(): array
    {
        $o = fn (string $code, string $patient, string $service, ?string $nurse, string $date, string $time, string $status, int $amount) => compact('code', 'patient', 'service', 'nurse', 'date', 'time', 'status', 'amount');

        return [
            $o('RW-20512', 'Hendra Wijaya', 'Perawatan luka', 'Ners Budi Santoso', '2026-12-22', '09:00', 'on_the_way', 185000),
            $o('RW-20511', 'Sri Lestari', 'Fisioterapi', 'Rina Maharani, S.Ft', '2026-12-22', '08:00', 'in_progress', 275000),
            $o('RW-20509', 'Ahmad Fauzi', 'Infus vitamin', 'Ners Siti Aminah', '2026-12-22', '10:30', 'assigned', 350000),
            $o('RW-20508', 'Maria Wulandari', 'Home visit dokter', null, '2026-12-22', '13:00', 'paid', 250000),
            $o('RW-20506', 'Bambang Sutrisno', 'Cek lab di rumah', null, '2026-12-22', '14:00', 'unpaid', 120000),
            $o('RW-20503', 'Lina Marlina', 'Perawat lansia', 'Ners Yuni Astuti', '2026-12-22', '07:00', 'done', 450000),
            $o('RW-20501', 'Dedi Kurniawan', 'Injeksi IM/IV', 'Ners Dimas Pratama', '2026-12-21', '16:00', 'done', 150000),
            $o('RW-20499', 'Ratna Sari', 'Perawatan luka', 'Ners Siti Aminah', '2026-12-21', '11:00', 'done', 185000),
            $o('RW-20497', 'Yusuf Hidayat', 'Fisioterapi', null, '2026-12-23', '09:00', 'paid', 275000),
            $o('RW-20495', 'Wati Susilawati', 'Home visit dokter', 'dr. Anisa Putri', '2026-12-23', '15:30', 'assigned', 250000),
            $o('RW-20493', 'Hasan Basri', 'Infus vitamin', null, '2026-12-24', '10:00', 'unpaid', 350000),
            $o('RW-20490', 'Endang Pratiwi', 'Perawat lansia', null, '2026-12-21', '08:00', 'cancelled', 450000),
        ];
    }

    /** 7 hari 22–28 Des; hari tanpa kunjungan (27 Des) memicu state kosong. */
    public static function adminSchedule(): array
    {
        $v = fn (string $time, string $patient, string $service, string $nurse, string $area, string $status) => compact('time', 'patient', 'service', 'nurse', 'area', 'status');
        $visits = [
            22 => [
                $v('13:00', 'Maria Wulandari', 'Home visit dokter', 'dr. Anisa Putri', 'Kebayoran Baru', 'paid'),
                $v('09:00', 'Hendra Wijaya', 'Perawatan luka', 'Ners Budi Santoso', 'Kemang', 'on_the_way'),
                $v('08:00', 'Sri Lestari', 'Fisioterapi', 'Rina Maharani, S.Ft', 'Bekasi Selatan', 'in_progress'),
                $v('10:30', 'Ahmad Fauzi', 'Infus vitamin', 'Ners Siti Aminah', 'Cilandak', 'assigned'),
                $v('07:00', 'Lina Marlina', 'Perawat lansia', 'Ners Yuni Astuti', 'Pasar Minggu', 'done'),
                $v('14:00', 'Bambang Sutrisno', 'Cek lab di rumah', 'Ners Dimas Pratama', 'Tebet', 'unpaid'),
            ],
            23 => [
                $v('09:00', 'Yusuf Hidayat', 'Fisioterapi', 'Rina Maharani, S.Ft', 'Bekasi Barat', 'paid'),
                $v('15:30', 'Wati Susilawati', 'Home visit dokter', 'dr. Anisa Putri', 'Kebayoran Lama', 'assigned'),
                $v('11:00', 'Ratna Sari', 'Perawatan luka', 'Ners Budi Santoso', 'Kemang', 'scheduled'),
            ],
            24 => [
                $v('10:00', 'Hasan Basri', 'Infus vitamin', 'Ners Siti Aminah', 'Cilandak', 'unpaid'),
                $v('08:30', 'Dedi Kurniawan', 'Injeksi IM/IV', 'Ners Dimas Pratama', 'Tebet', 'scheduled'),
                $v('13:30', 'Nur Aini', 'Perawatan luka', 'Ners Budi Santoso', 'Pondok Indah', 'scheduled'),
                $v('16:00', 'Agus Salim', 'Fisioterapi', 'Rina Maharani, S.Ft', 'Bekasi Selatan', 'paid'),
            ],
            25 => [
                $v('09:00', 'Endang Pratiwi', 'Perawat lansia', 'Ners Yuni Astuti', 'Pasar Minggu', 'scheduled'),
            ],
            26 => [
                $v('10:00', 'Hendra Wijaya', 'Perawatan luka', 'Ners Budi Santoso', 'Kemang', 'scheduled'),
                $v('14:00', 'Sri Lestari', 'Fisioterapi', 'Rina Maharani, S.Ft', 'Bekasi Selatan', 'scheduled'),
            ],
            27 => [],
            28 => [
                $v('09:30', 'Maria Wulandari', 'Home visit dokter', 'dr. Anisa Putri', 'Kebayoran Baru', 'scheduled'),
                $v('11:00', 'Lina Marlina', 'Perawat lansia', 'Ners Yuni Astuti', 'Pasar Minggu', 'scheduled'),
            ],
        ];

        $days = [];
        foreach ($visits as $day => $list) {
            // Pesanan belum dibayar / baru dibayar belum punya tenaga medis (sama dengan adminOrders).
            $list = array_map(fn ($x) => in_array($x['status'], ['unpaid', 'paid'], true) ? [...$x, 'nurse' => null] : $x, $list);
            $days[] = ['date' => sprintf('2026-12-%02d', $day), 'today' => $day === 22, 'visits' => $list];
        }

        return $days;
    }

    public static function adminNurses(): array
    {
        $n = fn (string $id, string $name, string $profession, string $str, string $strExpiry, string $area, float $rating, int $visitsThisMonth, string $status) => compact('id', 'name', 'profession', 'str', 'strExpiry', 'area', 'rating', 'visitsThisMonth', 'status');

        return [
            $n('N-01', 'Ners Budi Santoso', 'Perawat', '3174-2019-0412', '2028-05-14', 'Kemang', 4.9, 42, 'active'),
            $n('N-02', 'Rina Maharani, S.Ft', 'Fisioterapis', '3216-2020-0087', '2029-02-20', 'Bekasi Selatan', 4.8, 38, 'active'),
            $n('N-03', 'Ners Siti Aminah', 'Perawat', '3171-2018-0233', '2027-08-09', 'Cilandak', 4.9, 40, 'active'),
            $n('N-04', 'dr. Anisa Putri', 'Dokter umum', '3173-2017-1180', '2027-11-30', 'Kebayoran Baru', 4.7, 25, 'active'),
            $n('N-05', 'Ners Yuni Astuti', 'Perawat', '3175-2018-0560', '2027-01-03', 'Pasar Minggu', 4.8, 36, 'active'),
            $n('N-06', 'Ners Dimas Pratama', 'Perawat', '3174-2019-0991', '2026-12-29', 'Tebet', 4.6, 33, 'active'),
            $n('N-07', 'Ners Fitri Handayani', 'Perawat', '3276-2024-0144', '2029-06-18', 'Depok', 0.0, 0, 'pending'),
            $n('N-08', 'Agung Setiawan, S.Ft', 'Fisioterapis', '3173-2024-0271', '2029-09-02', 'Pondok Indah', 0.0, 0, 'pending'),
            $n('N-09', 'dr. Rizky Hakim', 'Dokter umum', '3171-2024-0309', '2029-10-11', 'Menteng', 0.0, 0, 'pending'),
            $n('N-10', 'Ners Lestari Ningsih', 'Perawat', '3172-2016-0720', '2028-11-15', 'Jakarta Timur', 4.4, 0, 'inactive'),
        ];
    }

    public static function adminPatients(): array
    {
        $p = fn (string $id, string $name, int $age, string $phone, string $area, int $visits, string $lastVisit, string $note) => compact('id', 'name', 'age', 'phone', 'area', 'visits', 'lastVisit', 'note');

        return [
            $p('P-01', 'Hendra Wijaya', 67, '0812-3456-7801', 'Kemang', 14, '2026-12-22', 'Perawatan luka pasca operasi'),
            $p('P-02', 'Sri Lestari', 72, '0813-2211-4590', 'Bekasi Selatan', 22, '2026-12-22', 'Fisioterapi stroke ringan'),
            $p('P-03', 'Ahmad Fauzi', 45, '0857-9012-3345', 'Cilandak', 6, '2026-12-22', 'Alergi penisilin'),
            $p('P-04', 'Maria Wulandari', 58, '0811-8800-2231', 'Kebayoran Baru', 9, '2026-12-22', 'Hipertensi, kontrol rutin'),
            $p('P-05', 'Bambang Sutrisno', 63, '0821-4455-6672', 'Tebet', 3, '2026-12-14', ''),
            $p('P-06', 'Lina Marlina', 81, '0878-1234-9008', 'Pasar Minggu', 31, '2026-12-22', 'Perawatan lansia harian'),
            $p('P-07', 'Dedi Kurniawan', 39, '0896-7788-1203', 'Tebet', 4, '2026-12-21', ''),
            $p('P-08', 'Ratna Sari', 52, '0815-6677-8890', 'Kemang', 7, '2026-12-21', 'Diabetes, luka kaki'),
            $p('P-09', 'Yusuf Hidayat', 69, '0852-3300-1176', 'Bekasi Barat', 11, '2026-12-10', 'Terapi pasca patah tulang'),
            $p('P-10', 'Wati Susilawati', 74, '0819-2468-1357', 'Kebayoran Lama', 5, '2026-12-05', 'Perlu pendamping keluarga'),
        ];
    }

    /** Keuangan Desember 2026. Uang dalam rupiah bulat. */
    public static function adminFinance(): array
    {
        $t = fn (string $date, string $code, string $patient, string $method, int $amount, string $status) => compact('date', 'code', 'patient', 'method', 'amount', 'status');

        return [
            'stats' => [
                ['label' => 'Pendapatan bulan ini', 'value' => 'Rp248,6 jt', 'delta' => '12,4% dari Nov', 'trend' => 'up', 'icon' => 'arrow-up'],
                ['label' => 'Dibayarkan ke tenaga medis', 'value' => 'Rp173,2 jt', 'delta' => '70% dari pendapatan', 'trend' => 'up', 'icon' => 'activity'],
                ['label' => 'Pendapatan bersih Rawela', 'value' => 'Rp75,4 jt', 'delta' => '9,8% dari Nov', 'trend' => 'up', 'icon' => 'arrow-up'],
                ['label' => 'Menunggu pembayaran', 'value' => 'Rp4,3 jt', 'delta' => '2 transaksi gagal', 'trend' => 'down', 'icon' => 'arrow-down'],
            ],
            'revenue' => [
                ['label' => 'Rab 16', 'amount' => 8200000],
                ['label' => 'Kam 17', 'amount' => 9100000],
                ['label' => 'Jum 18', 'amount' => 8600000],
                ['label' => 'Sab 19', 'amount' => 11300000],
                ['label' => 'Min 20', 'amount' => 10400000],
                ['label' => 'Sen 21', 'amount' => 9400000],
                ['label' => 'Sel 22', 'amount' => 10100000],
            ],
            'transactions' => [
                $t('2026-12-22', 'RW-20512', 'Hendra Wijaya', 'QRIS', 185000, 'success'),
                $t('2026-12-22', 'RW-20511', 'Sri Lestari', 'Transfer bank', 275000, 'success'),
                $t('2026-12-22', 'RW-20509', 'Ahmad Fauzi', 'GoPay', 350000, 'success'),
                $t('2026-12-22', 'RW-20508', 'Maria Wulandari', 'Kartu kredit', 250000, 'success'),
                $t('2026-12-22', 'RW-20506', 'Bambang Sutrisno', 'QRIS', 120000, 'pending'),
                $t('2026-12-22', 'RW-20505', 'Rudi Hartono', 'Transfer bank', 210000, 'failed'),
                $t('2026-12-21', 'RW-20501', 'Dedi Kurniawan', 'OVO', 150000, 'success'),
                $t('2026-12-21', 'RW-20490', 'Endang Pratiwi', 'QRIS', 450000, 'refunded'),
                $t('2026-12-21', 'RW-20488', 'Tuti Handayani', 'GoPay', 185000, 'failed'),
                $t('2026-12-20', 'RW-20480', 'Ratna Sari', 'Transfer bank', 185000, 'pending'),
            ],
            'payouts' => [
                ['nurse' => 'Ners Budi Santoso', 'visits' => 42, 'amount' => 12600000, 'status' => 'paid'],
                ['nurse' => 'Ners Siti Aminah', 'visits' => 40, 'amount' => 12000000, 'status' => 'paid'],
                ['nurse' => 'Rina Maharani, S.Ft', 'visits' => 38, 'amount' => 11400000, 'status' => 'scheduled'],
                ['nurse' => 'Ners Yuni Astuti', 'visits' => 36, 'amount' => 10800000, 'status' => 'scheduled'],
                ['nurse' => 'Ners Dimas Pratama', 'visits' => 33, 'amount' => 9900000, 'status' => 'scheduled'],
                ['nurse' => 'dr. Anisa Putri', 'visits' => 25, 'amount' => 11250000, 'status' => 'paid'],
            ],
        ];
    }

    public static function adminReviews(): array
    {
        $r = fn (string $id, string $patient, string $nurse, string $service, int $rating, string $text, string $date, bool $replied) => compact('id', 'patient', 'nurse', 'service', 'rating', 'text', 'date', 'replied');

        return [
            $r('R-01', 'Sri Lestari', 'Rina Maharani, S.Ft', 'Fisioterapi', 5, 'Sangat sabar dan telaten. Ibu saya jadi semangat latihan setiap hari.', '2026-12-21', true),
            $r('R-02', 'Hendra Wijaya', 'Ners Budi Santoso', 'Perawatan luka', 5, 'Penanganan luka rapi, penjelasannya mudah dipahami.', '2026-12-20', false),
            $r('R-03', 'Lina Marlina', 'Ners Yuni Astuti', 'Perawat lansia', 5, 'Ramah dan tepat waktu, keluarga kami sangat terbantu.', '2026-12-19', true),
            $r('R-04', 'Maria Wulandari', 'dr. Anisa Putri', 'Home visit dokter', 4, 'Dokter datang sesuai jadwal dan menjelaskan dengan jelas.', '2026-12-18', false),
            $r('R-05', 'Dedi Kurniawan', 'Ners Dimas Pratama', 'Injeksi IM/IV', 4, 'Cepat dan tidak sakit. Hanya sedikit terlambat dari jadwal.', '2026-12-17', true),
            $r('R-06', 'Ratna Sari', 'Ners Siti Aminah', 'Perawatan luka', 5, 'Sudah beberapa kali dirawat, selalu memuaskan.', '2026-12-16', true),
            $r('R-07', 'Ahmad Fauzi', 'Ners Siti Aminah', 'Infus vitamin', 3, 'Layanan baik, tetapi alat datang terlambat 30 menit.', '2026-12-15', false),
            $r('R-08', 'Bambang Sutrisno', 'Ners Dimas Pratama', 'Cek lab di rumah', 2, 'Hasil lab keluar lebih lama dari yang dijanjikan.', '2026-12-13', false),
            $r('R-09', 'Wati Susilawati', 'dr. Anisa Putri', 'Home visit dokter', 4, 'Dokter komunikatif, obat dijelaskan satu per satu.', '2026-12-12', true),
            $r('R-10', 'Yusuf Hidayat', 'Rina Maharani, S.Ft', 'Fisioterapi', 1, 'Kunjungan dibatalkan sepihak tanpa pemberitahuan.', '2026-12-10', true),
        ];
    }
}
