<?php

namespace Tests\Feature\Pages;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class UserDashboardTest extends TestCase
{
    public function test_user_dashboard(): void
    {
        $this->get('/akun')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('akun/dashboard')
                ->has('upcoming', 2)
                ->has('patients', 2)
                ->has('history', 3)
                ->where('activeVisit.code', 'RW-20512')
                ->where('patients.0.name', 'Hendra Wijaya'));
    }
}
