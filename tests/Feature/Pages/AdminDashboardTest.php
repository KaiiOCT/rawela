<?php

namespace Tests\Feature\Pages;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminDashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_dashboard(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/dashboard')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/dashboard')
                ->has('stats', 4)
                ->has('revenue', 7)
                ->has('alerts', 3)
                ->has('orders', 6)
                ->where('orders.0.code', 'RW-20512'));
    }

    public function test_old_admin_url_is_gone(): void
    {
        $this->get('/admin')->assertNotFound();
    }
}
