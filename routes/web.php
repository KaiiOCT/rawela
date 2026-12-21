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
Route::get('verifikasi-otp', function (Request $request) {
    $phone = $request->query('phone');

    return Inertia::render('auth/verifikasi-otp', [
        'phone' => is_string($phone) && preg_match('/^\+628\d{8,11}$/', $phone) ? $phone : '+6281234567890',
    ]);
})->name('otp');
Route::inertia('daftar', 'auth/daftar')->name('daftar');

Route::get('booking/jadwal', fn () => Inertia::render('booking/jadwal', [
    'dates' => Demo::bookingDates(),
    'timeSlots' => Demo::timeSlots(),
    'nurses' => Demo::scheduleNurses(),
    'summary' => Demo::bookingSummary(),
]))->name('booking.jadwal');
Route::get('booking/pembayaran', fn () => Inertia::render('booking/pembayaran', [
    'paymentMethods' => Demo::paymentMethods(),
    'summary' => Demo::bookingSummary(),
    'holdSeconds' => 1721,
]))->name('booking.pembayaran');

Route::get('tracking', fn () => Inertia::render('tracking', [
    'order' => Demo::trackingOrder(),
    'nurse' => Demo::nurses()[1],
    'steps' => Demo::trackingSteps(),
    'eta' => Demo::trackingEta(),
    'trip' => Demo::trackingTrip(),
]))->name('tracking');

Route::get('akun', fn () => Inertia::render('akun/dashboard', Demo::userDashboard()))->name('akun.dashboard');

Route::get('admin', fn () => Inertia::render('admin/dashboard', Demo::adminDashboard()))->name('admin.dashboard');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
