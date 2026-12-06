type SlotDay = { dayOfWeek?: number | null; specificDate?: string | null };
const weekdays = [
  { day: 1, name: 'Mon', full: 'Monday' }, { day: 2, name: 'Tue', full: 'Tuesday' },
  { day: 3, name: 'Wed', full: 'Wednesday' }, { day: 4, name: 'Thu', full: 'Thursday' },
  { day: 5, name: 'Fri', full: 'Friday' }, { day: 6, name: 'Sat', full: 'Saturday' },
];
export function slotWeekday(slot: SlotDay): number | undefined {
  if (slot.specificDate) {
    const day = new Date(slot.specificDate.slice(0, 10) + 'T12:00:00+05:30').getUTCDay();
    return Number.isNaN(day) ? undefined : day;
  }
  return slot.dayOfWeek ?? undefined;
}
export function visibleTimetableDays(slots: SlotDay[]) {
  return slots.some(slot => slotWeekday(slot) === 0)
    ? [...weekdays, { day: 0, name: 'Sun', full: 'Sunday' }] : weekdays;
}
