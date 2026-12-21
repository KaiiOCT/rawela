<?php

use App\Support\Demo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('welcome', [
    'services' => Demo::services(),
    'nurses' => Demo::nurses(),
    'testimonials' => Demo::testimonials(),
    'faqs' => Demo::faqs(),
]))->name('home');

Route::inertia('masuk', 'auth/masuk')->name('masuk');
Route::get('verifikasi-otp', fn (Request $request) => Inertia::render('auth/verifikasi-otp', [
    'phone' => $request->query('phone', '+6281234567890'),
]))->name('otp');
Route::inertia('daftar', 'auth/daftar')->name('daftar');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
