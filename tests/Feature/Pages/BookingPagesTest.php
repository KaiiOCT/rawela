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
                ->where('summary.time', '09:00'));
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
}
