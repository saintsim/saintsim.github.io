// Dates when Tokyo BRT runs its weekend/holiday (土休日) timetable whatever the day of the week.
// Add a line for each new notice; the dates vary from year to year. Both ends are inclusive.
const holidayTimetablePeriods: { from: string; to: string }[] = [
    { from: '2026-12-29', to: '2027-01-03' } // New Year, from the notice at the bus stop
];

export function isHolidayTimetable(date: Date): boolean {
    // local date as YYYY-MM-DD, which compares correctly as a string
    const day = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
    ].join('-');
    return holidayTimetablePeriods.some(({ from, to }) => day >= from && day <= to);
}
