import { test, expect } from '../../fixtures/test';
import { buildBooking } from '../../test-data/bookings';

test.describe('Booking API', () => {
  test('health check responds @smoke', async ({ request }) => {
    const response = await request.get('/ping');
    expect(response.status()).toBe(201);
  });

  test('create a booking and read it back', async ({ bookingClient }) => {
    const booking = buildBooking();

    const createResponse = await bookingClient.createBooking(booking);
    expect(createResponse.ok()).toBeTruthy();
    expect(createResponse.headers()['content-type']).toContain('application/json');

    const created = await createResponse.json();
    expect(created.bookingid).toEqual(expect.any(Number));
    expect(created.booking).toMatchObject(booking);

    const getResponse = await bookingClient.getBooking(created.bookingid);
    expect(getResponse.status()).toBe(200);
    expect(await getResponse.json()).toMatchObject(booking);
  });

  test('update a booking with a valid token', async ({ bookingClient }) => {
    const created = await (await bookingClient.createBooking(buildBooking())).json();
    const token = await bookingClient.createToken();
    const updated = buildBooking({ firstname: 'Updated', totalprice: 999 });

    const response = await bookingClient.updateBooking(created.bookingid, updated, token);

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject(updated);
  });

  test('delete a booking and confirm it no longer exists', async ({ bookingClient }) => {
    const created = await (await bookingClient.createBooking(buildBooking())).json();
    const token = await bookingClient.createToken();

    const deleteResponse = await bookingClient.deleteBooking(created.bookingid, token);
    expect(deleteResponse.status()).toBe(201);

    const getResponse = await bookingClient.getBooking(created.bookingid);
    expect(getResponse.status()).toBe(404);
  });
});

test.describe('Booking API - negative cases', () => {
  test('auth with wrong credentials does not return a token', async ({ request }) => {
    const response = await request.post('/auth', {
      data: { username: 'admin', password: 'wrong' },
    });
    const body = await response.json();

    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });

  test('delete without a token is forbidden', async ({ bookingClient }) => {
    const created = await (await bookingClient.createBooking(buildBooking())).json();

    const response = await bookingClient.deleteBooking(created.bookingid);
    expect(response.status()).toBe(403);
  });

  test('requesting a non-existent booking returns 404', async ({ bookingClient }) => {
    const response = await bookingClient.getBooking(999999999);
    expect(response.status()).toBe(404);
  });
});
