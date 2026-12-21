// @vitest-environment jsdom
import {
    cleanup,
    render,
    screen,
    waitFor,
    within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vite-plus/test';
import { toast } from 'sonner';
import Tracking from '@/pages/tracking';
import { nurses } from '@/test/fixtures';

vi.mock('@inertiajs/react', () => import('@/test/inertia'));
vi.mock('sonner', () => ({ toast: { success: vi.fn() } }));
afterEach(() => {
    cleanup();
    vi.clearAllMocks();
});

test('batalkan → dialog konfirmasi → status pesanan menjadi dibatalkan', async () => {
    const user = userEvent.setup();
    render(
        <Tracking
            order={{
                code: 'RW-20512',
                service: 'Perawatan luka',
                nurse: 'Ners Budi Santoso',
                date: '2026-12-22',
                time: '09:00',
                status: 'on_the_way',
                amount: 157250,
            }}
            nurse={nurses[0]}
            steps={[
                {
                    label: 'Dalam perjalanan',
                    description: 'Berangkat 08.31',
                    time: 'Tiba ± 18 menit',
                    state: 'current',
                },
            ]}
            eta="18 menit lagi"
            trip={{
                route: '4,2 km',
                vehicle: 'Motor · B 4821 SKN',
                patient: 'Hendra Wijaya, 64 th',
                address: 'Jl. Kemang Raya No. 12',
                addressShort: 'Jl. Kemang Raya',
                notes: 'Pagar hitam',
                payment: 'QRIS · Lunas',
            }}
        />,
    );

    expect(screen.queryByText('Dibatalkan')).toBeNull();

    await user.click(screen.getByRole('button', { name: 'Batalkan pesanan' }));
    const dialog = screen.getByRole('dialog', {
        name: 'Batalkan pesanan ini?',
    });
    await user.click(
        within(dialog).getByRole('button', { name: 'Ya, batalkan' }),
    );

    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getAllByText('Dibatalkan').length).toBeGreaterThan(0);
    expect(screen.getByText('Pesanan dibatalkan')).toBeTruthy();
    expect(toast.success).toHaveBeenCalledWith('Pesanan dibatalkan');
    // Pemicu dialog sudah hilang: fokus harus pindah ke pemberitahuan, bukan <body>.
    await waitFor(() =>
        expect(document.activeElement).toBe(screen.getByRole('status')),
    );
    expect(
        screen.queryByRole('button', { name: 'Batalkan pesanan' }),
    ).toBeNull();
});
