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

    public function test_daftar_renders(): void
    {
        $this->get('/daftar')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('auth/daftar'));
    }

    public function test_otp_uses_default_phone(): void
    {
        $this->get('/verifikasi-otp')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('auth/verifikasi-otp')
                ->where('phone', '+6281234567890'));
    }

    public function test_otp_reads_phone_from_query(): void
    {
        $this->get('/verifikasi-otp?phone=%2B6281111111111')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('auth/verifikasi-otp')
                ->where('phone', '+6281111111111'));
    }

    public function test_otp_array_phone_falls_back_to_default(): void
    {
        $this->get('/verifikasi-otp?phone[]=x')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->where('phone', '+6281234567890'));
    }

    public function test_otp_junk_phone_falls_back_to_default(): void
    {
        $this->get('/verifikasi-otp?phone='.urlencode('<b>hai</b>'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->where('phone', '+6281234567890'));
    }
}
