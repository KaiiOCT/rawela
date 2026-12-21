/** Normalisasi nomor HP Indonesia ke format `+62…`; `null` jika tidak valid. */
export function normalizePhone(input: string): string | null {
    const cleaned = input.replace(/[\s\-.()]/g, '');
    let national: string;

    if (cleaned.startsWith('+62')) {
        national = cleaned.slice(3);
    } else if (cleaned.startsWith('62')) {
        national = cleaned.slice(2);
    } else if (cleaned.startsWith('0')) {
        national = cleaned.slice(1);
    } else {
        return null;
    }

    return /^8\d{8,11}$/.test(national) ? `+62${national}` : null;
}

/** Tampilan lokal berkelompok, mis. `+6281288901123` → `0812-8890-1123`. */
export function formatPhoneDisplay(phone: string): string {
    const local = `0${phone.replace(/^\+62/, '')}`;

    return local.replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3');
}
