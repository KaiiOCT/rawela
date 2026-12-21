import type { LucideIcon } from 'lucide-react';

export type Service = {
    slug: string;
    name: string;
    description: string;
    image: string;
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
export type Fee = {
    label: string;
    amount: number | null;
    note?: string;
    hideOnMobile?: boolean;
}; // amount null → tampil note ("Gratis"/"Termasuk")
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
    nurseId?: number; // id perawat terpilih (dipakai untuk query tautan antar langkah)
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
export type AdminVisit = {
    time: string; // HH:mm
    patient: string;
    service: string;
    nurse: string | null; // null = belum ditugaskan
    area: string;
    status: OrderStatus;
};
export type AdminDay = { date: string; today: boolean; visits: AdminVisit[] };
export type AdminNurse = {
    id: string;
    name: string;
    profession: string;
    str: string;
    strExpiry: string; // ISO
    area: string;
    rating: number;
    visitsThisMonth: number;
    status: 'active' | 'pending' | 'inactive';
};
export type AdminPatient = {
    id: string;
    name: string;
    age: number;
    phone: string; // format lokal 0812-3456-7890
    area: string;
    visits: number;
    lastVisit: string; // ISO
    note: string;
};
export type AdminTransaction = {
    date: string; // ISO
    code: string;
    patient: string;
    method: string;
    amount: number;
    status: 'success' | 'pending' | 'refunded' | 'failed';
};
export type AdminPayout = {
    nurse: string;
    visits: number;
    amount: number;
    status: 'paid' | 'scheduled';
};
export type AdminReview = {
    id: string;
    patient: string;
    nurse: string;
    service: string;
    rating: number; // 1-5
    text: string;
    date: string; // ISO
    replied: boolean;
};
export type ChartBar = { label: string; amount: number };
/** Pengguna di sidebar/header dashboard; `subtitle` = email atau peran. */
export type DashboardUser = { name: string; subtitle: string };
export type GoogleAccount = { name: string; email: string };
