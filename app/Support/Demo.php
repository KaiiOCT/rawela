<?php

namespace App\Support;

/**
 * Satu-satunya sumber data dummy Rawela sampai backend tersedia.
 * Setiap task menambah method yang dibutuhkannya; bentuk data mengikuti resources/js/types/rawela.ts.
 */
final class Demo
{
    /** Urutan dan harga mengikuti "Harga Section" landing page. */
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
}
