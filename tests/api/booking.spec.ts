import { test, expect, type APIRequestContext } from "@playwright/test";
import { functions } from "cypress/types/lodash";

test.use({
  baseURL: "https://restful-booker.herokuapp.com",
  extraHTTPHeaders: { Accept: "application/json" },
});

const newBooking = {
  firstname: "test",
  lastname: "user",
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: "2027-01-10", checkout: "2027-01-12" },
  additionalneeds: "Breakfast",
};

async function getToken(request: APIRequestContext): Promise<string> {
  const response = await request.post("/auth", {
    data: {
      username: "admin",
      password: "password123",
    },
  });
  expect(response.ok()).toBe(true);
  const body = await response.json();
  return body.token;
}

async function createBooking(request: APIRequestContext): Promise<number> {
  const response = await request.post("/booking", { data: newBooking });
  expect(response.status()).toBe(200);
  const body = await response.json();
  return body.bookingid;
}

test.describe("Booking API Tests", () => {
  test("Should return a valid authentication token", async ({ request }) => {
    const token = await getToken(request);

    expect(token).toBeTruthy();
    expect(typeof token).toBe("string");
  });
  // 2. Create booking directly without helper
  test("should create a new booking", async ({ request }) => {
    const response = await request.post("/booking", {
      data: newBooking,
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(typeof body.bookingid).toBe("number");
    expect(body.booking).toMatchObject(newBooking);
  });

  // 3. Read booking
  test("should retrieve an existing booking", async ({ request }) => {
    const bookingId = await createBooking(request);

    const response = await request.get(`/booking/${bookingId}`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toEqual(newBooking);
  });

  // 4. Full update using PUT
  test("should update a booking using PUT", async ({ request }) => {
    const bookingId = await createBooking(request);
    const token = await getToken(request);

    const updatedBooking = {
      ...newBooking,
      firstname: "UpdatedName",
    };

    const response = await request.put(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${token}`,
      },
      data: updatedBooking,
    });

    expect(response.status()).toBe(200);

    // Verify the update was actually saved
    const getResponse = await request.get(`/booking/${bookingId}`);
    const body = await getResponse.json();

    expect(body).toEqual(updatedBooking);
  });

  // 5. Partial update using PATCH
  test("should partially update a booking using PATCH", async ({ request }) => {
    const bookingId = await createBooking(request);
    const token = await getToken(request);

    const response = await request.patch(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${token}`,
      },
      data: {
        totalprice: 999,
      },
    });

    expect(response.status()).toBe(200);

    const getResponse = await request.get(`/booking/${bookingId}`);
    const body = await getResponse.json();

    expect(body.totalprice).toBe(999);
    expect(body.firstname).toBe(newBooking.firstname);
  });

  // 6. Delete booking
  test("should delete an existing booking", async ({ request }) => {
    const bookingId = await createBooking(request);
    const token = await getToken(request);

    const response = await request.delete(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${token}`,
      },
    });

    expect([200, 201]).toContain(response.status());

    // Verify booking no longer exists
    const getResponse = await request.get(`/booking/${bookingId}`);

    expect(getResponse.status()).toBe(404);
  });

  // 7. Security: Update without authentication
  test("should reject PUT request without authentication token", async ({
    request,
  }) => {
    const bookingId = await createBooking(request);

    const updatedBooking = {
      ...newBooking,
      firstname: "UnauthorizedUser",
    };

    const response = await request.put(`/booking/${bookingId}`, {
      data: updatedBooking,
    });

    expect(response.status()).toBe(403);
  });
});
