// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vite-plus/test';
import AdminPesanan from '@/pages/admin/pesanan';
import { orders } from '@/test/fixtures';

vi.mock('@inertiajs/react', () => import('@/test/inertia'));
afterEach(() => {
    cleanup();
    vi.clearAllMocks();
});

test('pencarian tanpa hasil menampilkan empty state, "Hapus filter" mengembalikan baris', async () => {
    const user = userEvent.setup();
    render(<AdminPesanan orders={orders} />);

    expect(screen.getByText('#RW-20512')).toBeTruthy();

    await user.type(
        screen.getByRole('searchbox', { name: /Cari kode, pasien/ }),
        'tidak-ada',
    );

    expect(screen.getByText('Tidak ada pesanan yang cocok')).toBeTruthy();
    expect(screen.queryByText('#RW-20512')).toBeNull();

    await user.click(screen.getByRole('button', { name: 'Hapus filter' }));

    expect(screen.getByText('#RW-20512')).toBeTruthy();
    expect(screen.getByText('#RW-20513')).toBeTruthy();
    expect(
        (
            screen.getByRole('searchbox', {
                name: /Cari kode, pasien/,
            }) as HTMLInputElement
        ).value,
    ).toBe('');
});
