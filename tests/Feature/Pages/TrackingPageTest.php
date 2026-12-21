<?php

namespace Tests\Feature\Pages;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TrackingPageTest extends TestCase
{
    public function test_tracking(): void
    {
        $this->get('/tracking')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('tracking')
                ->has('steps', 5)
                ->where('steps', fn ($s) => collect($s)->where('state', 'current')->count() === 1)
                ->where('order.code', 'RW-20512')
                ->where('order.status', 'on_the_way')
                ->where('nurse.name', 'Ners Budi Santoso, S.Kep')
                ->where('eta', '09.00 · 18 menit lagi'));
    }
}
