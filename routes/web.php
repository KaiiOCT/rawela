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

Route::inertia('masuk', 'auth/masuk')->name('masuk');
Route::get('daftar', fn () => Inertia::render('auth/daftar', [
    'googleAccount' => Demo::googleAccount(),
]))->name('daftar');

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

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', fn () => Inertia::render('admin/dashboard', Demo::adminDashboard()))->name('dashboard');
    Route::get('dashboard/pesanan', fn () => Inertia::render('admin/pesanan', [
        'user' => Demo::adminUser(),
        'orders' => Demo::adminOrders(),
    ]))->name('admin.pesanan');
    Route::get('dashboard/tenaga-medis', fn () => Inertia::render('admin/tenaga-medis', [
        'user' => Demo::adminUser(),
        'nurses' => Demo::adminNurses(),
    ]))->name('admin.tenaga-medis');
    Route::get('dashboard/pasien', fn () => Inertia::render('admin/pasien', [
        'user' => Demo::adminUser(),
        'patients' => Demo::adminPatients(),
    ]))->name('admin.pasien');
    Route::get('dashboard/keuangan', fn () => Inertia::render('admin/keuangan', [
        'user' => Demo::adminUser(),
    ] + Demo::adminFinance()))->name('admin.keuangan');
    Route::get('dashboard/ulasan', fn () => Inertia::render('admin/ulasan', [
        'user' => Demo::adminUser(),
        'reviews' => Demo::adminReviews(),
    ]))->name('admin.ulasan');
    Route::get('dashboard/jadwal', fn () => Inertia::render('admin/jadwal', [
        'user' => Demo::adminUser(),
        'days' => Demo::adminSchedule(),
    ]))->name('admin.jadwal');
});

require __DIR__.'/settings.php';
