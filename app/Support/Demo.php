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
            ['slug' => 'perawatan-luka', 'name' => 'Perawatan luka', 'description' => 'Pembersihan dan ganti balutan luka operasi, diabetes, atau luka bakar ringan.', 'icon' => 'bandage', 'duration' => '45–60 menit · per kunjungan', 'price' => 185000],
            ['slug' => 'infus-vitamin', 'name' => 'Infus vitamin', 'description' => 'Pemasangan infus vitamin atau cairan sesuai resep dokter, dipantau sampai selesai.', 'icon' => 'droplets', 'duration' => '90–120 menit · termasuk cairan', 'price' => 350000],
            ['slug' => 'injeksi-im-iv', 'name' => 'Injeksi IM/IV', 'description' => 'Injeksi IM/IV dengan obat dari resep Anda.', 'icon' => 'syringe', 'duration' => '± 20 menit · obat dari resep Anda', 'price' => 150000],
            ['slug' => 'fisioterapi', 'name' => 'Fisioterapi', 'description' => 'Latihan gerak pasca stroke, operasi lutut, atau nyeri punggung oleh fisioterapis.', 'icon' => 'activity', 'duration' => '60 menit · per sesi', 'price' => 275000],
            ['slug' => 'home-visit-dokter', 'name' => 'Home visit dokter', 'description' => 'Dokter umum memeriksa, memberi diagnosis, dan resep di rumah Anda.', 'icon' => 'stethoscope', 'duration' => '30–45 menit · termasuk resep digital', 'price' => 250000],
            ['slug' => 'cek-lab', 'name' => 'Cek lab di rumah', 'description' => 'Ambil sampel darah untuk gula, kolesterol, asam urat, dan lainnya. Hasil via WhatsApp.', 'icon' => 'test-tube', 'duration' => 'Mulai dari 1 parameter', 'price' => 120000],
            ['slug' => 'perawat-lansia', 'name' => 'Perawat lansia', 'description' => 'Pendampingan harian: mandi, makan, minum obat, dan cek tanda vital.', 'icon' => 'heart-handshake', 'duration' => '8 jam · per hari', 'price' => 450000],
        ];
    }

    public static function nurses(): array
    {
        return [
            ['id' => 1, 'name' => 'dr. Anisa Putri', 'title' => 'Dokter umum', 'photo' => null, 'rating' => 4.9, 'reviews' => 312, 'experienceYears' => 8, 'specialties' => ['Home visit dokter'], 'str' => 'STR 3171-2019-0042', 'area' => 'Jakarta Selatan', 'availability' => 'Tersedia hari ini · 14.00, 16.30'],
            ['id' => 2, 'name' => 'Ners Budi Santoso, S.Kep', 'title' => 'Perawat luka', 'photo' => null, 'rating' => 4.9, 'reviews' => 208, 'experienceYears' => 6, 'specialties' => ['Perawatan luka'], 'str' => 'STR 3174-2018-1187', 'area' => 'Jakarta Selatan', 'availability' => 'Tersedia hari ini · 09.00, 13.00'],
            ['id' => 3, 'name' => 'Rina Maharani, S.Ft', 'title' => 'Fisioterapis', 'photo' => null, 'rating' => 4.8, 'reviews' => 164, 'experienceYears' => 5, 'specialties' => ['Fisioterapi'], 'str' => 'STR 3275-2020-0316', 'area' => 'Bekasi', 'availability' => 'Tersedia besok · 08.00, 10.00'],
        ];
    }

    /** Dua perawat pilihan di frame Jadwal berbeda dari kartu landing; Budi dipakai ulang dari nurses(). */
    public static function scheduleNurses(): array
    {
        return [
            self::nurses()[1],
            ['id' => 4, 'name' => 'Ners Siti Aminah, S.Kep', 'title' => 'Perawat luka & lansia', 'photo' => null, 'rating' => 4.9, 'reviews' => 341, 'experienceYears' => 9, 'specialties' => ['Perawatan luka', 'Perawat lansia'], 'str' => 'STR 3171-2015-0921', 'area' => 'Jakarta Selatan', 'availability' => 'Tersedia hari ini'],
            ['id' => 5, 'name' => 'Ners Dimas Pratama, A.Md.Kep', 'title' => 'Perawat umum', 'photo' => null, 'rating' => 4.7, 'reviews' => 96, 'experienceYears' => 4, 'specialties' => ['Perawatan luka'], 'str' => 'STR 3174-2021-0458', 'area' => 'Jakarta Selatan', 'availability' => 'Tersedia hari ini'],
        ];
    }

    /** 7 hari di frame Jadwal: 21 Des = hari ini, 25 Des penuh. */
    public static function bookingDates(): array
    {
        return array_map(
            fn (int $day) => ['date' => sprintf('2026-12-%02d', $day), 'available' => $day !== 25, 'today' => $day === 21],
            range(21, 27),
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
    public static function bookingSummary(): array
    {
        $service = self::services()[0];

        return [
            'service' => $service,
            'orderCode' => 'RW-20512',
            'serviceMeta' => '45–60 menit · alat steril',
            'subtitle' => 'Bapak Hendra Wijaya (64 th) · Kemang, Jakarta Selatan',
            'subtitleShort' => 'Bapak Hendra Wijaya · Kemang, Jaksel',
            'patient' => 'Hendra Wijaya, 64 th',
            'date' => '2026-12-22',
            'time' => '09:00',
            'nurse' => 'Ners Budi Santoso',
            'address' => 'Jl. Kemang Raya No. 12, Jaksel',
            'fees' => [
                ['label' => 'Perawatan luka', 'amount' => $service['price']],
                ['label' => 'Transport', 'amount' => null, 'note' => 'Gratis'],
                ['label' => 'Alat medis dasar', 'amount' => null, 'note' => 'Termasuk'],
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
            'etaChip' => 'Tiba ± 18 menit',
        ];
    }

    /** Lima langkah timeline; tepat satu `current`. Untuk step current, `time` = chip ETA. */
    public static function trackingSteps(): array
    {
        return [
            ['label' => 'Pembayaran berhasil', 'description' => 'Sen, 21 Des · 20.14', 'time' => null, 'state' => 'done'],
            ['label' => 'Tenaga medis ditugaskan', 'description' => 'Ners Budi Santoso · 08.05', 'time' => null, 'state' => 'done'],
            ['label' => 'Dalam perjalanan', 'description' => 'Berangkat 08.31', 'time' => self::trackingTrip()['etaChip'], 'state' => 'current'],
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
                ['code' => 'RW-20377', 'service' => 'Perawatan luka', 'nurse' => 'Ners Budi Santoso', 'patient' => 'Bapak Hendra', 'date' => '2026-12-18', 'time' => '09:00', 'status' => 'done', 'amount' => 185000, 'reviewed' => false],
                ['code' => 'RW-20341', 'service' => 'Fisioterapi', 'nurse' => 'Rina Maharani, S.Ft', 'patient' => 'Ibu Sri', 'date' => '2026-12-15', 'time' => '08:00', 'status' => 'done', 'amount' => 275000, 'reviewed' => true],
                ['code' => 'RW-20299', 'service' => 'Home visit dokter', 'nurse' => 'dr. Anisa Putri', 'patient' => 'Bapak Hendra', 'date' => '2026-12-11', 'time' => '14:00', 'status' => 'done', 'amount' => 250000, 'reviewed' => true],
            ],
        ];
    }

    /** Dashboard admin (frame "Dashboard Admin"): Dewi Wulandari, Selasa 22 Desember 2026. */
    public static function adminDashboard(): array
    {
        return [
            'user' => ['name' => 'Dewi Wulandari', 'subtitle' => 'Admin operasional'],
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
}
