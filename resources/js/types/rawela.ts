import type { LucideIcon } from 'lucide-react';

export type Service = {
    slug: string;
    name: string;
    description: string;
    icon: string;
    duration: string;
    price: number;
};
export type Nurse = {
    id: number;
    name: string;
    title: string;
    photo: string | null;
    rating: number;
    reviews: number;
    experienceYears: number;
    specialties: string[];
    str: string;
    area: string;
    availability: string;
};
export type Testimonial = {
    name: string;
    city: string;
    service: string;
    rating: number;
    quote: string;
};
export type Faq = { question: string; answer: string };
export type TimeSlot = {
    time: string;
    period: 'pagi' | 'siang';
    available: boolean;
};
export type Fee = { label: string; amount: number | null; note?: string }; // amount null → tampil note ("Gratis"/"Termasuk")
export type BookingDate = { date: string; available: boolean; today: boolean };
export type BookingSummary = {
    service: Service;
    orderCode?: string; // nomor pesanan (pen: RW-20512), tampil di langkah pembayaran
    serviceMeta?: string; // keterangan singkat di kartu ringkasan (pen: "45–60 menit · alat steril")
    subtitle?: string; // konteks pesanan di kepala halaman (desktop)
    subtitleShort?: string; // versi mobile
    patient: string;
    date: string;
    time: string;
    nurse: string;
    address: string;
    fees: Fee[];
};
export type PaymentMethod = {
    id: 'qris' | 'va' | 'card';
    label: string;
    description: string;
    shortDescription?: string; // versi mobile bila berbeda (pen: QRIS)
};
export type VisitStatus =
    | 'scheduled'
    | 'on_the_way'
    | 'in_progress'
    | 'done'
    | 'cancelled';
// Status pesanan di sisi admin: status kunjungan + tahap sebelum berangkat (pen: "Status Badge").
export type OrderStatus = VisitStatus | 'unpaid' | 'paid' | 'assigned';
export type Visit = {
    code: string;
    service: string;
    nurse: string;
    date: string;
    time: string;
    status: VisitStatus;
    amount: number;
    patient?: string; // pen: "Ibu Sri Lestari" / "Bapak Hendra"
    patientShort?: string; // label pasien versi mobile (pen: "Pak Hendra")
    paid?: boolean; // kunjungan mendatang: badge pembayaran + tombol Bayar
    address?: string;
    reviewed?: boolean; // riwayat: sudah diulas → aksi "Lihat laporan"
    eta?: string; // judul kartu kunjungan aktif
};
export type NavItem = {
    label: string;
    icon: LucideIcon;
    href?: string; // tanpa href = belum ada tujuan (tampil nonaktif)
    active?: boolean;
    badge?: string;
};
export type Patient = {
    id: number;
    name: string;
    age: number;
    relation: string;
    note?: string; // catatan kondisi (pen: "Pasca stroke · fisioterapi rutin")
};
export type TrackingStep = {
    label: string;
    description: string;
    time: string | null;
    state: 'done' | 'current' | 'upcoming';
};
export type TrackingTrip = {
    route: string; // pen: "4,2 km lewat Jl. Ampera Raya"
    vehicle: string;
    patient: string;
    address: string;
    addressShort: string; // label di peta
    notes: string;
    payment: string;
    etaChip: string;
};
export type AdminStat = {
    label: string;
    value: string;
    delta: string;
    trend: 'up' | 'down';
    icon: string;
};
export type AdminAlert = {
    title: string;
    description: string;
    tone: 'warning' | 'danger' | 'info';
    action: string; // label tombol (pen: Tugaskan / Lihat / Ingatkan)
};
export type Order = {
    code: string;
    patient: string;
    service: string;
    nurse: string | null;
    date: string; // ISO YYYY-MM-DD
    time: string; // HH:mm
    status: OrderStatus;
    amount: number;
};
export type ChartBar = { label: string; amount: number };
export type GoogleAccount = { name: string; email: string };
