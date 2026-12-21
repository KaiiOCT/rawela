<?php

namespace Tests\Feature\Pages;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AdminDashboardTest extends TestCase
{
    public function test_admin_dashboard(): void
    {
        $this->get('/admin')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('admin/dashboard')
                ->has('stats', 4)
                ->has('revenue', 7)
                ->has('alerts', 3)
                ->has('orders', 6)
                ->where('orders.0.code', 'RW-20512'));
    }
}
