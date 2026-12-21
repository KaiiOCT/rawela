<?php

namespace Tests\Feature\Pages;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AuthPagesTest extends TestCase
{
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
