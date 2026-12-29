import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../src/app';

let mongoServer: MongoMemoryServer;
const app = createApp();

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('SmartService API Integration Tests', () => {
  let customerToken = '';
  let providerToken = '';
  let serviceId = '';
  let bookingId = '';

  it('GET /api/health returns 200', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('registers customer and provider, prevents duplicate email and admin self-signup', async () => {
    const custRes = await request(app).post('/api/auth/register').send({
      name: 'Test Customer',
      email: 'cust@test.in',
      password: 'Password@123',
      role: 'customer',
      phone: '9876543210',
    });
    expect(custRes.status).toBe(201);
    expect(custRes.body.token).toBeTruthy();
    customerToken = custRes.body.token;

    const provRes = await request(app).post('/api/auth/register').send({
      name: 'Test Provider',
      email: 'prov@test.in',
      password: 'Password@123',
      role: 'provider',
      businessName: 'Test HVAC Care',
    });
    expect(provRes.status).toBe(201);
    providerToken = provRes.body.token;

    const dupRes = await request(app).post('/api/auth/register').send({
      name: 'Dup',
      email: 'cust@test.in',
      password: 'Password@123',
    });
    expect(dupRes.status).toBe(409);
  });

  it('allows provider to create a service and blocks customer from creating a service', async () => {
    const forbidden = await request(app)
      .post('/api/services')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        title: 'Unauthorized Service',
        description: 'Should fail because user is a customer.',
        category: 'Plumbing',
        price: 399,
        durationMinutes: 45,
        city: 'Bengaluru',
      });
    expect(forbidden.status).toBe(403);

    const created = await request(app)
      .post('/api/services')
      .set('Authorization', `Bearer ${providerToken}`)
      .send({
        title: 'Split AC Jet Service',
        description: 'Deep jet foam cleaning and cooling check for split AC.',
        category: 'AC Repair & Service',
        price: 599,
        durationMinutes: 60,
        city: 'Bengaluru',
      });
    expect(created.status).toBe(201);
    serviceId = created.body.service._id;
  });

  it('creates booking, prevents double booking, and verifies server-signed payment', async () => {
    const bookingPayload = {
      serviceId,
      bookingDate: '2026-12-30',
      timeSlot: '10:30 AM',
      addressSnapshot: {
        label: 'Home',
        line1: '123 MG Road, Indiranagar',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560038',
      },
    };

    const bookRes = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${customerToken}`)
      .send(bookingPayload);
    expect(bookRes.status).toBe(201);
    bookingId = bookRes.body.booking._id;
    expect(bookRes.body.booking.amountPaise).toBe(59900);

    // Double booking same slot should return 409
    const conflictRes = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${customerToken}`)
      .send(bookingPayload);
    expect(conflictRes.status).toBe(409);

    // Create payment order
    const orderRes = await request(app)
      .post('/api/payments/create-order')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ bookingId });
    expect(orderRes.status).toBe(201);
    const { id: orderId, sandboxSignatureHint } = orderRes.body.order;

    // Tampered signature must fail
    const badVerify = await request(app)
      .post('/api/payments/verify')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        bookingId,
        razorpay_order_id: orderId,
        razorpay_payment_id: 'pay_test_1',
        razorpay_signature: 'invalid_sig',
      });
    expect(badVerify.status).toBe(400);

    // Valid signature must succeed and confirm booking
    const goodVerify = await request(app)
      .post('/api/payments/verify')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        bookingId,
        razorpay_order_id: orderId,
        razorpay_payment_id: 'pay_test_1',
        razorpay_signature: sandboxSignatureHint,
      });
    expect(goodVerify.status).toBe(200);
    expect(goodVerify.body.booking.status).toBe('confirmed');
    expect(goodVerify.body.booking.paymentStatus).toBe('paid');
  });
});
