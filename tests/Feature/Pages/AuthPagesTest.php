<?php

namespace Tests\Feature\Pages;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AuthPagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_renders_auth_login(): void
    {
        $this->get('/login')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('auth/login'));
    }

    public function test_settings_profile_renders_for_logged_in_user(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/settings/profile')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('settings/profile'));
    }

    public function test_masuk_renders(): void
    {
        $this->get('/masuk')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('auth/masuk'));
    }

    public function test_lengkapi_profil_receives_google_account(): void
    {
        $this->get('/daftar')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('auth/daftar')
                ->where('googleAccount.name', 'Rina Kartika')
                ->where('googleAccount.email', 'rina.kartika@gmail.com'));
    }

    public function test_otp_page_is_gone(): void
    {
        $this->get('/verifikasi-otp')->assertNotFound();
    }
}
