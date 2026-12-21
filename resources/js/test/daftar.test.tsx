// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vite-plus/test';
import Daftar from '@/pages/auth/daftar';
import { router } from '@/test/inertia';

vi.mock('@inertiajs/react', () => import('@/test/inertia'));
afterEach(() => {
    cleanup();
    vi.clearAllMocks();
});

test('submit kosong menampilkan error dan memfokuskan field pertama yang salah', async () => {
    const user = userEvent.setup();
    render(
        <Daftar
            googleAccount={{ name: 'Rina Kartika', email: 'rina@example.com' }}
        />,
    );

    const name = screen.getByRole('textbox', { name: /Nama lengkap/ });
    await user.clear(name);
    await user.click(
        screen.getByRole('button', { name: 'Simpan dan lanjutkan' }),
    );

    expect(screen.getByText('Nama lengkap wajib diisi')).toBeTruthy();
    expect(screen.getByText('Alamat wajib diisi')).toBeTruthy();
    expect(document.activeElement).toBe(name);
    expect(name.getAttribute('aria-invalid')).toBe('true');
    expect(router.visit).not.toHaveBeenCalled();
});
