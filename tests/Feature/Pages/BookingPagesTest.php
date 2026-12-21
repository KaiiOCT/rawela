<?php

namespace Tests\Feature\Pages;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class BookingPagesTest extends TestCase
{
    public function test_jadwal(): void
    {
        $this->get('/booking/jadwal')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('booking/jadwal')
                ->has('dates', 7)
                ->has('timeSlots', 8)
                ->where('timeSlots.0.time', '07:00')
                ->has('nurses', 3)
                ->where('summary.service.name', 'Perawatan luka')
                ->where('summary.patient', 'Hendra Wijaya, 64 th')
                ->where('summary.date', '2026-12-22')
                ->where('summary.time', '09:00')
                ->where('dates.0.date', '2026-12-22')
                ->where('dates.0.today', true));
    }

    public function test_jadwal_membaca_pilihan_dari_query(): void
    {
        $this->get('/booking/jadwal?tanggal=2026-12-24&jam=13:00&perawat=4')
            ->assertInertia(fn (Assert $page) => $page
                ->where('summary.date', '2026-12-24')
                ->where('summary.time', '13:00')
                ->where('summary.nurse', 'Ners Siti Aminah'));
    }

    public function test_pembayaran(): void
    {
        $this->get('/booking/pembayaran')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('booking/pembayaran')
                ->has('paymentMethods', 3)
                ->where('paymentMethods.0.id', 'qris')
                ->where('holdSeconds', 1721)
                ->where('summary.service.name', 'Perawatan luka'));
    }

    public function test_pembayaran_memakai_pilihan_valid(): void
    {
        $this->get('/booking/pembayaran?tanggal=2026-12-24&jam=13:00&perawat=4')
            ->assertInertia(fn (Assert $page) => $page
                ->where('summary.date', '2026-12-24')
                ->where('summary.time', '13:00')
                ->where('summary.nurse', 'Ners Siti Aminah'));
    }

    public function test_pembayaran_pilihan_tidak_valid_jatuh_ke_default(): void
    {
        $this->get('/booking/pembayaran?tanggal=2030-01-01&jam=03:00&perawat=99')
            ->assertInertia(fn (Assert $page) => $page
                ->where('summary.date', '2026-12-22')
                ->where('summary.time', '09:00')
                ->where('summary.nurse', 'Ners Budi Santoso'));
    }

    public function test_pembayaran_menolak_tanggal_dan_jam_penuh(): void
    {
        // 25 Des penuh, 15:00 penuh.
        $this->get('/booking/pembayaran?tanggal=2026-12-25&jam=15:00')
            ->assertInertia(fn (Assert $page) => $page
                ->where('summary.date', '2026-12-22')
                ->where('summary.time', '09:00'));
    }

    public function test_pembayaran_query_berbentuk_array_jatuh_ke_default(): void
    {
        $this->get('/booking/pembayaran?tanggal[]=2026-12-24&jam[]=13:00&perawat[]=4')
            ->assertInertia(fn (Assert $page) => $page
                ->where('summary.date', '2026-12-22')
                ->where('summary.time', '09:00')
                ->where('summary.nurse', 'Ners Budi Santoso'));
    }
}
