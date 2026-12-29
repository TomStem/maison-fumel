export type AvailabilityStatus = 'available' | 'option' | 'booked';

// A plain status covers the whole day; the object splits it for changeover days.
export type DayAvailability =
  | AvailabilityStatus
  | { morning: AvailabilityStatus; afternoon: AvailabilityStatus };
