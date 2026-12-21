import { House, LocateFixed, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type Block = {
    x: number;
    y: number;
    w: number;
    h: number;
    tone: string;
    park: boolean;
};

function makeBlocks(
    cols: number[],
    rows: number[],
    w: number,
    h: number,
    parks: Array<[number, number]>,
): Block[] {
    return rows.flatMap((y, j) =>
        cols.map((x, i) => ({
            x,
            y,
            w,
            h,
            park: parks.some(([pi, pj]) => pi === i && pj === j),
            tone:
                (i * 2 + j * 3) % 4 === 0 ? "fill-slate-200" : "fill-slate-100",
        })),
    );
}

const desktopBlocks = makeBlocks(
    [20, 160, 300, 440, 580, 720],
    Array.from({ length: 10 }, (_, j) => 20 + j * 120),
    120,
    100,
    [
        [1, 1],
        [4, 4],
    ],
);
const mobileBlocks = makeBlocks([10, 102, 194, 286], [12, 116, 220], 80, 90, [
    [0, 0],
]);

function Blocks({ blocks }: { blocks: Block[] }) {
    return blocks.map((b) => (
        <rect
            key={`${b.x}-${b.y}`}
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx={10}
            className={b.park ? "fill-success-bg" : b.tone}
        />
    ));
}

function NursePin({
    cx,
    cy,
    r,
    initials,
}: {
    cx: number;
    cy: number;
    r: number;
    initials: string;
}) {
    return (
        <g>
            <circle cx={cx} cy={cy} r={r + 8} className="fill-primary-800/15" />
            <circle
                cx={cx}
                cy={cy}
                r={r + 8}
                className="nurse-halo fill-primary-800/25"
            />
            <circle
                cx={cx}
                cy={cy}
                r={r}
                strokeWidth={3}
                className="fill-primary-50 stroke-white drop-shadow-md"
            />
            <text
                x={cx}
                y={cy}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-primary-800 font-heading text-base font-bold"
            >
                {initials}
            </text>
        </g>
    );
}

function HomePin({ cx, cy, r }: { cx: number; cy: number; r: number }) {
    const icon = r * 0.9;

    return (
        <g>
            <circle
                cx={cx}
                cy={cy}
                r={r}
                strokeWidth={3}
                className="fill-primary-800 stroke-white drop-shadow-md"
            />
            <House
                x={cx - icon / 2}
                y={cy - icon / 2}
                width={icon}
                height={icon}
                className="text-white"
            />
        </g>
    );
}

const mapButton =
    "flex size-11 items-center justify-center text-slate-900 transition-colors duration-200 ease-out hover:bg-slate-100 focus-visible:ring-4 focus-visible:ring-blue-500/40 focus-visible:outline-none";

/**
 * Peta ilustrasi (bukan peta sungguhan). Gambar `aria-hidden`; padanan teksnya
 * (ETA, jarak, alamat) ada di kartu ETA desktop dan sheet mobile.
 */
export default function RouteMap({
    initials,
    eta,
    route,
    addressShort,
    className,
}: {
    initials: string;
    eta: string;
    route: string;
    addressShort: string;
    className?: string;
}) {
    return (
        <>
            {/* Desktop */}
            <div
                className={cn(
                    "relative hidden min-h-[1130px] overflow-hidden rounded-xl border border-slate-200 bg-white lg:block",
                    className,
                )}
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 728 1130"
                    preserveAspectRatio="xMidYMin slice"
                    className="absolute inset-0 size-full"
                >
                    <Blocks blocks={desktopBlocks} />
                    <text
                        x={182}
                        y={172}
                        className="fill-success font-sans text-[13px] font-medium"
                    >
                        Taman Langsat
                    </text>
                    <text
                        x={24}
                        y={372}
                        className="fill-slate-500 font-sans text-xs"
                    >
                        Jl. Ampera Raya
                    </text>
                    <text
                        x={592}
                        y={480}
                        transform="rotate(-90 592 480)"
                        className="fill-slate-500 font-sans text-xs"
                    >
                        Jl. Kemang Raya
                    </text>
                    <path
                        d="M150 610 V370 H290"
                        strokeWidth={5}
                        strokeDasharray="8 8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="fill-none stroke-slate-300"
                    />
                    <path
                        d="M290 370 H432 V250 H571 V130"
                        strokeWidth={6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="fill-none stroke-primary-800"
                    />
                    <circle
                        cx={150}
                        cy={610}
                        r={8}
                        strokeWidth={3}
                        className="fill-white stroke-slate-400"
                    />
                    <g className="drop-shadow-md">
                        <rect
                            x={371}
                            y={108}
                            width={166}
                            height={48}
                            rx={12}
                            className="fill-white"
                        />
                        <text
                            x={384}
                            y={130}
                            className="fill-slate-900 font-sans text-[13px] font-semibold"
                        >
                            Rumah pasien
                        </text>
                        <text
                            x={384}
                            y={147}
                            className="fill-slate-600 font-sans text-xs"
                        >
                            {addressShort}
                        </text>
                    </g>
                    <HomePin cx={570} cy={130} r={24} />
                    <NursePin cx={290} cy={370} r={24} initials={initials} />
                </svg>

                <div className="absolute top-6 left-6 flex flex-col gap-1 rounded-lg bg-white px-5 py-4 shadow-xl shadow-slate-900/10">
                    <p className="text-[13px] font-medium text-slate-600">
                        Perkiraan tiba
                    </p>
                    <p className="font-heading text-[28px] leading-tight font-bold text-slate-900">
                        {eta}
                    </p>
                    <p className="text-[13px] text-slate-600">{route}</p>
                </div>

                <div className="absolute right-6 bottom-6 flex flex-col divide-y divide-slate-300 overflow-hidden rounded-md border border-slate-300 bg-white">
                    <button
                        type="button"
                        aria-label="Perbesar peta"
                        className={mapButton}
                    >
                        <Plus className="size-5" aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        aria-label="Perkecil peta"
                        className={mapButton}
                    >
                        <Minus className="size-5" aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        aria-label="Pusatkan ke perawat"
                        className={mapButton}
                    >
                        <LocateFixed className="size-5" aria-hidden="true" />
                    </button>
                </div>
            </div>

            {/* Mobile */}
            <div className="relative h-80 overflow-hidden bg-white lg:hidden">
                <svg
                    aria-hidden="true"
                    viewBox="0 0 375 320"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 size-full"
                >
                    <Blocks blocks={mobileBlocks} />
                    <path
                        d="M40 320 V210 H96"
                        strokeWidth={5}
                        strokeDasharray="8 8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="fill-none stroke-slate-300"
                    />
                    <path
                        d="M96 210 H180 V104 H272 V68"
                        strokeWidth={6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="fill-none stroke-primary-800"
                    />
                    <HomePin cx={272} cy={68} r={20} />
                    <NursePin cx={96} cy={210} r={20} initials={initials} />
                </svg>
                <button
                    type="button"
                    aria-label="Pusatkan ke perawat"
                    className="absolute right-3 bottom-3 flex size-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-900 shadow-md transition-colors duration-200 ease-out hover:bg-slate-100 focus-visible:ring-4 focus-visible:ring-blue-500/40 focus-visible:outline-none"
                >
                    <LocateFixed className="size-5" aria-hidden="true" />
                </button>
            </div>
        </>
    );
}
