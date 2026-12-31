import { test, expect } from "../../src/fixtures";
import type { Booking } from "../../src/api/types";
import bookingData from "../../src/data/booking.json";

const newBooking: Booking = bookingData;

// Configure Booking API base URL
test.use({
  baseURL: "https://restful-booker.herokuapp.com",
});

test.describe("Booking API Tests", () => {
  // Authentication
  test("should return a valid authentication token", async ({
    bookingClient,
  }) => {
    const token = await bookingClient.getToken();

    expect(token).toBeTruthy();
    expect(typeof token).toBe("string");
  });

  // Create booking
  test("should create a new booking", async ({ bookingClient }) => {
    const response = await bookingClient.create(newBooking);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toEqual({
      bookingid: expect.any(Number),
      booking: newBooking,
    });
  });

  // Retrieve booking
  test("should retrieve an existing booking", async ({ bookingClient }) => {
    const bookingId = await bookingClient.createAndGetId(newBooking);

    const response = await bookingClient.get(bookingId);

    expect(response.status()).toBe(200);

    const body: Booking = await response.json();

    expect(body).toEqual(newBooking);
  });

  // Full update using PUT
  test("should update a booking using PUT", async ({ bookingClient }) => {
    const bookingId = await bookingClient.createAndGetId(newBooking);
    const token = await bookingClient.getToken();

    const updatedBooking: Booking = {
      ...newBooking,
      firstname: "UpdatedName",
    };

    const response = await bookingClient.update(
      bookingId,
      updatedBooking,
      token,
    );

    expect(response.status()).toBe(200);

    // Verify the update was saved
    const getResponse = await bookingClient.get(bookingId);
    const body: Booking = await getResponse.json();

    expect(body).toEqual(updatedBooking);
  });

  // Partial update using PATCH
  test("should partially update a booking using PATCH", async ({
    bookingClient,
  }) => {
    const bookingId = await bookingClient.createAndGetId(newBooking);
    const token = await bookingClient.getToken();

    const response = await bookingClient.patch(
      bookingId,
      { totalprice: 999 },
      token,
    );

    expect(response.status()).toBe(200);

    const getResponse = await bookingClient.get(bookingId);
    const body: Booking = await getResponse.json();

    expect(body.totalprice).toBe(999);
    expect(body.firstname).toBe(newBooking.firstname);
  });

  // Delete booking
  test("should delete an existing booking", async ({ bookingClient }) => {
    const bookingId = await bookingClient.createAndGetId(newBooking);
    const token = await bookingClient.getToken();

    const response = await bookingClient.delete(bookingId, token);

    expect(response.status()).toBe(201);

    const getResponse = await bookingClient.get(bookingId);

    expect(getResponse.status()).toBe(404);
  });

  // Security: Update without authentication
  test("should reject PUT request without authentication token", async ({
    bookingClient,
  }) => {
    const bookingId = await bookingClient.createAndGetId(newBooking);

    const updatedBooking: Booking = {
      ...newBooking,
      firstname: "UnauthorizedUser",
    };

    const response = await bookingClient.update(bookingId, updatedBooking);

    expect(response.status()).toBe(403);

    // Verify unauthorized changes were not saved
    const getResponse = await bookingClient.get(bookingId);

    expect(getResponse.status()).toBe(200);

    const body: Booking = await getResponse.json();

    expect(body.firstname).toBe(newBooking.firstname);
  });
});
