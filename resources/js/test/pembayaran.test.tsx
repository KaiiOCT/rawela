// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vite-plus/test';
import Pembayaran from '@/pages/booking/pembayaran';
import { paymentMethods, summary } from '@/test/fixtures';
import { router } from '@/test/inertia';

vi.mock('@inertiajs/react', () => import('@/test/inertia'));
afterEach(() => {
    cleanup();
    vi.clearAllMocks();
});

const renderPage = () =>
    render(
        <Pembayaran
            paymentMethods={paymentMethods}
            summary={summary}
            holdSeconds={1800}
        />,
    );

test('promo salah menampilkan error yang hilang saat kode diubah', async () => {
    const user = userEvent.setup();
    renderPage();

    const code = screen.getByRole('textbox', { name: 'Kode promo' });
    await user.clear(code);
    await user.type(code, 'SALAH');
    await user.click(screen.getByRole('button', { name: 'Pakai' }));

    expect(screen.getByText('Kode promo tidak ditemukan')).toBeTruthy();
    expect(code.getAttribute('aria-invalid')).toBe('true');

    await user.type(code, 'X');

    expect(screen.queryByText('Kode promo tidak ditemukan')).toBeNull();
    expect(code.getAttribute('aria-invalid')).toBe('false');
});

test('bayar tanpa persetujuan menampilkan error dan memfokuskan checkbox', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('button', { name: /Bayar sekarang/ }));

    const consent = screen.getByRole('checkbox');
    expect(
        screen.getByText('Anda perlu menyetujui syarat & kebijakan pembatalan'),
    ).toBeTruthy();
    expect(document.activeElement).toBe(consent);
    expect(consent.getAttribute('aria-describedby')).toBe('consent-error');
    expect(router.visit).not.toHaveBeenCalled();

    await user.click(consent);
    await user.click(screen.getByRole('button', { name: /Bayar sekarang/ }));

    expect(router.visit).toHaveBeenCalledWith('/tracking');
});
