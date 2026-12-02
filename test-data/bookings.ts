export type BookingDates = {
  checkin: string;
  checkout: string;
};

export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
};

function isoDate(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return date.toISOString().slice(0, 10);
}

/** Builds a booking with dynamic data so parallel runs do not collide. */
export function buildBooking(overrides: Partial<Booking> = {}): Booking {
  const suffix = Date.now().toString().slice(-6);
  return {
    firstname: `Test${suffix}`,
    lastname: 'Automation',
    totalprice: Math.floor(Math.random() * 900) + 100,
    depositpaid: true,
    bookingdates: { checkin: isoDate(7), checkout: isoDate(10) },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}
