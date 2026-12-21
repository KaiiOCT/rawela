<?php

use App\Support\Demo;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('welcome', [
    'services' => Demo::services(),
    'nurses' => Demo::nurses(),
    'testimonials' => Demo::testimonials(),
    'faqs' => Demo::faqs(),
]))->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
