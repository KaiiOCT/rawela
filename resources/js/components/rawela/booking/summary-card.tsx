import { CalendarCheck, Package } from 'lucide-react';
import { sumFees } from '@/lib/booking';
import { formatJam, formatRupiah, formatTanggal } from '@/lib/format';
import type { BookingSummary } from '@/types/rawela';

function Row({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div className="flex items-start justify-between gap-4 text-sm">
            <dt className="text-slate-600">{label}</dt>
            <dd className="text-right">{children}</dd>
        </div>
    );
}

export default function SummaryCard({
    summary,
    discount,
}: {
    summary: BookingSummary;
    discount?: number;
}) {
    const fees = discount
        ? [...summary.fees, { label: 'Promo SEHAT15', amount: discount }]
        : summary.fees;

    return (
        <div className="flex flex-col gap-4">
            <section
                aria-labelledby="ringkasan-title"
                className="flex flex-col gap-5 rounded-lg border border-slate-200 bg-white p-7"
            >
                <h2
                    id="ringkasan-title"
                    className="font-heading text-lg font-semibold text-slate-900"
                >
                    Ringkasan pesanan
                </h2>
                <div className="flex items-center gap-3.5">
                    <span
                        aria-hidden="true"
                        className="flex size-16 shrink-0 items-center justify-center rounded-md bg-primary-100 text-primary-800"
                    >
                        <Package className="size-7" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                        <p className="font-semibold text-slate-900">
                            {summary.service.name}
                        </p>
                        <p className="text-sm text-slate-600">
                            {summary.serviceMeta ?? summary.service.duration}
                        </p>
                    </div>
                </div>
                <hr className="border-slate-200" />
                <dl className="flex flex-col gap-3">
                    <Row label="Pasien">
                        <span className="font-semibold text-slate-900">
                            {summary.patient}
                        </span>
                    </Row>
                    <Row label="Tanggal">
                        <span className="font-semibold text-slate-900">
                            {formatTanggal(summary.date, { weekday: true })}
                        </span>
                    </Row>
                    <Row label="Jam">
                        <span className="font-semibold text-slate-900">
                            {formatJam(summary.time)}
                        </span>
                    </Row>
                    <Row label="Tenaga medis">
                        <span className="font-semibold text-slate-900">
                            {summary.nurse}
                        </span>
                    </Row>
                    <Row label="Alamat">
                        {summary.address ? (
                            <span className="font-semibold text-slate-900">
                                {summary.address}
                            </span>
                        ) : (
                            <span className="text-slate-500">
                                Diisi di langkah berikutnya
                            </span>
                        )}
                    </Row>
                </dl>
                <hr className="border-slate-200" />
                <dl className="flex flex-col gap-3">
                    {fees.map((fee) => (
                        <Row key={fee.label} label={fee.label}>
                            {fee.amount === null ? (
                                <span className="font-semibold text-success">
                                    {fee.note}
                                </span>
                            ) : (
                                <span
                                    className={
                                        fee.amount < 0
                                            ? 'font-semibold text-success'
                                            : 'font-semibold text-slate-900'
                                    }
                                >
                                    {fee.amount < 0 ? '−' : ''}
                                    {formatRupiah(Math.abs(fee.amount))}
                                </span>
                            )}
                        </Row>
                    ))}
                </dl>
                <hr className="border-slate-200" />
                <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">Total</span>
                    <span className="font-heading text-2xl font-bold text-primary-800">
                        {formatRupiah(sumFees(fees))}
                    </span>
                </div>
            </section>
            <p className="flex items-start gap-3 rounded-md bg-success-bg p-4 text-sm font-medium text-success">
                <CalendarCheck className="size-5 shrink-0" aria-hidden="true" />
                Gratis ubah jadwal atau batal hingga 2 jam sebelum kunjungan.
            </p>
        </div>
    );
}
