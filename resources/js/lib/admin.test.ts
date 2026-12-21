import { expect, test } from 'vite-plus/test';
import {
    countBy,
    countByStatus,
    filterNurses,
    filterOrders,
    filterPatients,
    filterReviews,
    filterTransactions,
    needsFollowUp,
    ratingSummary,
    strExpiringSoon,
    visitsForDay,
} from './admin';
import type {
    AdminNurse,
    AdminPatient,
    AdminReview,
    AdminTransaction,
    AdminVisit,
    Order,
} from '@/types/rawela';

const o = (code: string, patient: string, status: Order['status']): Order => ({
    code,
    patient,
    service: 'Perawatan luka',
    nurse: null,
    date: '2026-12-22',
    time: '09:00',
    status,
    amount: 1,
});
const orders = [
    o('RW-1', 'Sri Lestari', 'paid'),
    o('RW-2', 'Ahmad', 'paid'),
    o('RW-3', 'Budi', 'done'),
];

test('filterOrders: status dan kata kunci tak peka huruf besar', () => {
    expect(filterOrders(orders, 'all', '')).toHaveLength(3);
    expect(filterOrders(orders, 'paid', '')).toHaveLength(2);
    expect(filterOrders(orders, 'all', 'sri')).toEqual([orders[0]]);
    expect(filterOrders(orders, 'all', 'rw-3')).toEqual([orders[2]]);
    expect(filterOrders(orders, 'paid', 'budi')).toEqual([]);
});

test('countByStatus: all + per status', () => {
    expect(countByStatus(orders)).toMatchObject({ all: 3, paid: 2, done: 1 });
    expect(countByStatus([]).all).toBe(0);
});

test('visitsForDay: urut jam, tidak mengubah input', () => {
    const v = (time: string): AdminVisit => ({
        time,
        patient: 'p',
        service: 's',
        nurse: 'n',
        area: 'a',
        status: 'scheduled',
    });
    const day = [v('13:00'), v('08:00'), v('10:30')];
    expect(visitsForDay(day).map((x) => x.time)).toEqual([
        '08:00',
        '10:30',
        '13:00',
    ]);
    expect(day[0].time).toBe('13:00');
});

const nurse = (
    name: string,
    status: AdminNurse['status'],
    strExpiry = '2028-01-01',
): AdminNurse => ({
    id: name,
    name,
    profession: 'Perawat',
    str: '1',
    strExpiry,
    area: 'Tebet',
    rating: 4.5,
    visitsThisMonth: 1,
    status,
});

test('filterNurses + countBy', () => {
    const ns = [
        nurse('Budi', 'active'),
        nurse('Siti', 'pending'),
        nurse('Yuni', 'active'),
    ];
    expect(filterNurses(ns, 'active', '')).toHaveLength(2);
    expect(filterNurses(ns, 'all', 'sit')).toEqual([ns[1]]);
    expect(countBy(ns)).toEqual({ all: 3, active: 2, pending: 1 });
});

test('strExpiringSoon: <=30 hari dari 2026-12-22', () => {
    expect(strExpiringSoon('2027-01-03')).toBe(true);
    expect(strExpiringSoon('2027-01-21')).toBe(true);
    expect(strExpiringSoon('2027-01-22')).toBe(false);
    expect(strExpiringSoon('2028-01-01')).toBe(false);
});

test('filterPatients: nama, area, HP', () => {
    const p = (name: string, area: string, phone: string): AdminPatient => ({
        id: name,
        name,
        age: 50,
        phone,
        area,
        visits: 1,
        lastVisit: '2026-12-01',
        note: '',
    });
    const ps = [
        p('Sri', 'Bekasi', '0812-1111-2222'),
        p('Budi', 'Tebet', '0856-3333-4444'),
    ];
    expect(filterPatients(ps, 'bekasi')).toEqual([ps[0]]);
    expect(filterPatients(ps, '0856')).toEqual([ps[1]]);
    expect(filterPatients(ps, '')).toHaveLength(2);
});

const rv = (rating: number, replied = false): AdminReview => ({
    id: String(rating) + replied,
    patient: 'p',
    nurse: 'n',
    service: 's',
    rating,
    text: 't',
    date: '2026-12-01',
    replied,
});

test('ratingSummary + filterReviews', () => {
    const rs = [rv(5), rv(5), rv(4), rv(2), rv(1, true)];
    expect(ratingSummary(rs)).toEqual({
        average: 3.4,
        total: 5,
        counts: { 5: 2, 4: 1, 3: 0, 2: 1, 1: 1 },
    });
    expect(ratingSummary([]).average).toBe(0);
    expect(filterReviews(rs, 5)).toHaveLength(2);
    expect(filterReviews(rs, 'followup')).toEqual([rs[3]]);
    expect(filterReviews(rs, 'all')).toHaveLength(5);
    expect(needsFollowUp(rv(3))).toBe(true);
    expect(needsFollowUp(rv(4))).toBe(false);
});

test('filterTransactions', () => {
    const t = (status: AdminTransaction['status']): AdminTransaction => ({
        date: '2026-12-22',
        code: 'x',
        patient: 'p',
        method: 'QRIS',
        amount: 1,
        status,
    });
    const ts = [t('success'), t('failed'), t('success')];
    expect(filterTransactions(ts, 'success')).toHaveLength(2);
    expect(filterTransactions(ts, 'all')).toHaveLength(3);
});

test('filterOrders: spasi tepi dan awalan # diabaikan', () => {
    expect(filterOrders(orders, 'all', '  SRI  ')).toEqual([orders[0]]);
    expect(filterOrders(orders, 'all', '#RW-3')).toEqual([orders[2]]);
});

test('filterPatients: HP dicocokkan hanya dengan digit', () => {
    const p: AdminPatient = {
        id: '1',
        name: 'Hendra',
        age: 60,
        phone: '0812-3456-7801',
        area: 'Kemang',
        visits: 1,
        lastVisit: '2026-12-01',
        note: '',
    };
    expect(filterPatients([p], '081234567801')).toEqual([p]);
    expect(filterPatients([p], '0812 3456')).toEqual([p]);
    expect(filterPatients([p], '0899')).toEqual([]);
});

test('strExpiringSoon: STR yang sudah lewat tetap ditandai', () => {
    expect(strExpiringSoon('2026-11-15')).toBe(true);
});

test('ratingSummary: pembulatan satu desimal', () => {
    // (5+5+4)/3 = 4.666... -> 4.7
    expect(ratingSummary([rv(5), rv(5), rv(4)]).average).toBe(4.7);
});
