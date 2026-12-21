// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vite-plus/test';
import Jadwal from '@/pages/booking/jadwal';
import { dates, nurses, summary, timeSlots } from '@/test/fixtures';

vi.mock('@inertiajs/react', () => import('@/test/inertia'));
afterEach(() => {
    cleanup();
    vi.clearAllMocks();
});

test('memilih tanggal, jam, dan perawat lain membawa pilihan ke tautan pembayaran', async () => {
    const user = userEvent.setup();
    render(
        <Jadwal
            dates={dates}
            timeSlots={timeSlots}
            nurses={nurses}
            summary={summary}
        />,
    );

    await user.click(screen.getByRole('radio', { name: /Rab/ }));
    await user.click(screen.getByRole('radio', { name: /13\.00/ }));
    await user.click(screen.getByRole('radio', { name: /dr\. Anisa Putri/ }));

    const links = screen.getAllByRole('link', { name: /Lanjut ke pembayaran/ });
    expect(links).toHaveLength(2);

    for (const link of links) {
        const url = new URL(link.getAttribute('href') ?? '', 'http://x');
        expect(url.pathname).toBe('/booking/pembayaran');
        expect(url.searchParams.get('tanggal')).toBe('2026-12-23');
        expect(url.searchParams.get('jam')).toBe('13:00');
        expect(url.searchParams.get('perawat')).toBe('2');
    }
});
