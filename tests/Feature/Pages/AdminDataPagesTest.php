<?php

namespace Tests\Feature\Pages;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminDataPagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_tenaga_medis(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/dashboard/tenaga-medis')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/tenaga-medis')
                ->where('user.name', 'Dewi Wulandari')
                ->has('nurses', 10)
                ->has('nurses.0', fn (Assert $n) => $n->hasAll(['id', 'name', 'profession', 'str', 'strExpiry', 'area', 'rating', 'visitsThisMonth', 'status'])));
    }

    public function test_pasien(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/dashboard/pasien')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/pasien')
                ->where('user.name', 'Dewi Wulandari')
                ->has('patients', 10)
                ->has('patients.0', fn (Assert $p) => $p->hasAll(['id', 'name', 'age', 'phone', 'area', 'visits', 'lastVisit', 'note'])));
    }

    public function test_keuangan(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/dashboard/keuangan')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/keuangan')
                ->where('user.name', 'Dewi Wulandari')
                ->has('stats', 4)
                ->has('revenue', 7)
                ->has('transactions.0', fn (Assert $t) => $t->hasAll(['date', 'code', 'patient', 'method', 'amount', 'status']))
                ->has('payouts.0', fn (Assert $p) => $p->hasAll(['nurse', 'visits', 'amount', 'status'])));
    }

    public function test_ulasan(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/dashboard/ulasan')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/ulasan')
                ->where('user.name', 'Dewi Wulandari')
                ->has('reviews', 10)
                ->has('reviews.0', fn (Assert $r) => $r->hasAll(['id', 'patient', 'nurse', 'service', 'rating', 'text', 'date', 'replied'])));
    }

    public function test_guests_are_redirected(): void
    {
        foreach (['tenaga-medis', 'pasien', 'keuangan', 'ulasan'] as $p) {
            $this->get("/dashboard/$p")->assertRedirect('/login');
        }
    }
}
