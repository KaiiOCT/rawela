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
