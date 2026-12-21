<?php

namespace Tests\Feature\Pages;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminPesananJadwalTest extends TestCase
{
    use RefreshDatabase;

    public function test_pesanan(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/dashboard/pesanan')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/pesanan')
                ->where('user.name', 'Dewi Wulandari')
                ->has('orders', 12)
                ->has('orders.0', fn (Assert $o) => $o->hasAll(['code', 'patient', 'service', 'nurse', 'date', 'time', 'status', 'amount'])));
    }

    public function test_jadwal(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/dashboard/jadwal')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/jadwal')
                ->where('user.name', 'Dewi Wulandari')
                ->has('days', 7)
                ->where('days.0.date', '2026-12-22')
                ->where('days.0.today', true)
                ->has('days.0.visits.0', fn (Assert $v) => $v->hasAll(['time', 'patient', 'service', 'nurse', 'area', 'status'])));
    }

    public function test_guests_are_redirected(): void
    {
        $this->get('/dashboard/pesanan')->assertRedirect('/login');
        $this->get('/dashboard/jadwal')->assertRedirect('/login');
    }
}
