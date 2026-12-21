<?php

namespace Tests\Feature\Pages;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class LandingPageTest extends TestCase
{
    public function test_landing_renders_with_demo_data(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('welcome')
                ->has('services', 7)
                ->where('services.0.name', 'Perawatan luka')
                ->where('services.0.price', 185000)
                ->has('nurses', 3)
                ->has('testimonials')
                ->has('faqs'));
    }

    public function test_landing_gambar_layanan_dan_perawat_ada_di_public(): void
    {
        $props = $this->get('/')->assertOk()->viewData('page')['props'];

        foreach ($props['services'] as $service) {
            $this->assertFileExists(public_path($service['image']), $service['slug']);
        }

        $photos = array_filter(array_column($props['nurses'], 'photo'));
        $this->assertCount(2, $photos);
        foreach ($photos as $photo) {
            $this->assertFileExists(public_path($photo));
        }
    }

    public function test_page_language_is_indonesian(): void
    {
        $this->get('/')->assertOk()->assertSee('lang="id"', false);
    }
}
