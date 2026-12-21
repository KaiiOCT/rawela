import type {
    BookingDate,
    BookingSummary,
    Nurse,
    Order,
    PaymentMethod,
    TimeSlot,
} from '@/types/rawela';

const nurse = (id: number, name: string): Nurse => ({
    id,
    name,
    title: 'Perawat luka',
    photo: null,
    rating: 4.9,
    reviews: 100,
    experienceYears: 5,
    str: 'STR 1',
    area: 'Jakarta Selatan',
    availability: 'Tersedia hari ini',
});

export const nurses: Nurse[] = [
    nurse(1, 'Ners Budi Santoso, S.Kep'),
    nurse(2, 'dr. Anisa Putri'),
];

export const dates: BookingDate[] = [
    { date: '2026-12-22', available: true, today: true },
    { date: '2026-12-23', available: true, today: false },
    { date: '2026-12-24', available: false, today: false },
];

export const timeSlots: TimeSlot[] = [
    { time: '09:00', period: 'pagi', available: true },
    { time: '10:00', period: 'pagi', available: true },
    { time: '13:00', period: 'siang', available: true },
];

export const summary: BookingSummary = {
    service: {
        slug: 'perawatan-luka',
        name: 'Perawatan luka',
        description: 'Ganti balutan',
        image: '/images/layanan-perawatan-luka.webp',
        duration: '45–60 menit',
        price: 185000,
    },
    orderCode: 'RW-20512',
    patient: 'Bapak Hendra',
    date: '2026-12-22',
    time: '09:00',
    nurse: 'Ners Budi Santoso',
    nurseId: 1,
    address: 'Jl. Kemang Raya No. 12',
    fees: [
        { label: 'Perawatan luka', amount: 185000 },
        { label: 'Transport', amount: null, note: 'Gratis' },
    ],
};

export const paymentMethods: PaymentMethod[] = [
    { id: 'qris', label: 'QRIS', description: 'GoPay, OVO, DANA' },
    { id: 'va', label: 'Virtual account', description: 'BCA, Mandiri, BNI' },
];

export const orders: Order[] = [
    {
        code: 'RW-20512',
        patient: 'Hendra Wijaya',
        service: 'Perawatan luka',
        nurse: 'Ners Budi Santoso',
        date: '2026-12-22',
        time: '09:00',
        status: 'on_the_way',
        amount: 157250,
    },
    {
        code: 'RW-20513',
        patient: 'Sri Lestari',
        service: 'Fisioterapi',
        nurse: null,
        date: '2026-12-22',
        time: '10:00',
        status: 'paid',
        amount: 275000,
    },
];
