import { useState } from 'react';
import type { UIEvent } from 'react';

/** Indeks kartu yang sedang tampil di carousel geser (kartu selebar sama), untuk titik penanda. */
export function useCarouselIndex(count: number) {
    const [active, setActive] = useState(0);

    const onScroll = (e: UIEvent<HTMLElement>) => {
        const el = e.currentTarget;
        setActive(Math.round(el.scrollLeft / (el.scrollWidth / count)));
    };

    return { active, onScroll };
}
