import crypto from 'crypto';
import Razorpay from 'razorpay';
import { Request, Response } from 'express';
import { env } from '../config/env';
import { Booking } from '../models/Booking';
import { Payment } from '../models/Payment';
import { Notification } from '../models/Notification';
import { AppError } from '../utils/appError';
import { asyncHandler } from '../utils/asyncHandler';

function getRazorpayClient(): Razorpay | null {
  if (env.razorpayKeyId && env.razorpayKeySecret) {
    return new Razorpay({
      key_id: env.razorpayKeyId,
      key_secret: env.razorpayKeySecret,
    });
  }
  return null;
}

export const createPaymentOrder = asyncHandler(async (req: Request, res: Response) => {
  const { bookingId } = req.body as { bookingId: string };
  if (!bookingId) throw new AppError('bookingId is required.', 400);

  const booking = await Booking.findById(bookingId);
  if (!booking) throw new AppError('Booking not found.', 404);

  if (String(booking.customer) !== req.user!.id) {
    throw new AppError('Not authorized to pay for this booking.', 403);
  }

  if (booking.paymentStatus === 'paid') {
    throw new AppError('This booking is already paid.', 400);
  }

  const amountPaise = booking.amountPaise;
  const razorpay = getRazorpayClient();

  let gatewayOrderId: string;
  let gateway: 'razorpay' | 'sandbox' = 'sandbox';
  let sandboxToken: string | undefined;

  if (razorpay) {
    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt: `rcpt_${String(booking._id).slice(-12)}`,
    });
    gatewayOrderId = order.id;
    gateway = 'razorpay';
  } else {
    gatewayOrderId = `order_sandbox_${crypto.randomBytes(8).toString('hex')}`;
    sandboxToken = crypto
      .createHmac('sha256', env.jwtSecret)
      .update(gatewayOrderId)
      .digest('hex');
  }

  const payment = await Payment.create({
    booking: booking._id,
    customer: booking.customer,
    provider: booking.provider,
    amount: amountPaise,
    currency: 'INR',
    gateway,
    gatewayOrderId,
    status: 'created',
  });

  res.status(201).json({
    success: true,
    order: {
      id: gatewayOrderId,
      amount: amountPaise,
      currency: 'INR',
      gateway,
      keyId: env.razorpayKeyId || 'rzp_sandbox_mode',
      ...(sandboxToken && { sandboxSignatureHint: sandboxToken }),
    },
    paymentId: payment._id,
  });
});

export const verifyPayment = asyncHandler(async (req: Request, res: Response) => {
  const { bookingId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const payment = await Payment.findOne({ gatewayOrderId: razorpay_order_id });
  if (!payment) throw new AppError('Payment order not found.', 404);

  if (String(payment.customer) !== req.user!.id) {
    throw new AppError('Not authorized to verify this payment.', 403);
  }

  // Idempotency check
  if (payment.status === 'paid') {
    const existingBooking = await Booking.findById(payment.booking);
    return res.json({
      success: true,
      message: 'Payment already verified.',
      payment,
      booking: existingBooking,
    });
  }

  const secret =
    payment.gateway === 'razorpay' && env.razorpayKeySecret
      ? env.razorpayKeySecret
      : env.jwtSecret;

  const payload =
    payment.gateway === 'razorpay'
      ? `${razorpay_order_id}|${razorpay_payment_id}`
      : razorpay_order_id;

  const expectedSignature = crypto.createHmac('sha256', secret).update(payload).digest('hex');

  if (expectedSignature !== razorpay_signature) {
    payment.status = 'failed';
    await payment.save();
    await Booking.findByIdAndUpdate(bookingId, { paymentStatus: 'failed' });
    throw new AppError('Payment signature verification failed.', 400);
  }

  payment.gatewayPaymentId = razorpay_payment_id;
  payment.gatewaySignature = razorpay_signature;
  payment.status = 'paid';
  await payment.save();

  const booking = await Booking.findByIdAndUpdate(
    payment.booking,
    { paymentStatus: 'paid', status: 'confirmed' },
    { new: true }
  );

  await Notification.create({
    user: payment.provider,
    title: 'Payment Received',
    message: `Payment of ₹${(payment.amount / 100).toFixed(0)} received for booking #${String(payment.booking).slice(-6)}.`,
    type: 'payment',
  });

  res.json({
    success: true,
    message: 'Payment verified and booking confirmed.',
    payment,
    booking,
  });
});

export const handleRazorpayWebhook = asyncHandler(async (req: Request, res: Response) => {
  const signature = req.headers['x-razorpay-signature'] as string | undefined;
  if (!env.razorpayWebhookSecret || !signature) {
    throw new AppError('Webhook signature missing or unconfigured.', 400);
  }

  const expected = crypto
    .createHmac('sha256', env.razorpayWebhookSecret)
    .update(JSON.stringify(req.body))
    .digest('hex');

  if (expected !== signature) {
    throw new AppError('Invalid webhook signature.', 400);
  }

  const event = req.body.event;
  if (event === 'payment.captured') {
    const entity = req.body.payload?.payment?.entity;
    if (entity?.order_id) {
      const payment = await Payment.findOne({ gatewayOrderId: entity.order_id });
      if (payment && payment.status !== 'paid') {
        payment.status = 'paid';
        payment.gatewayPaymentId = entity.id;
        await payment.save();
        await Booking.findByIdAndUpdate(payment.booking, {
          paymentStatus: 'paid',
          status: 'confirmed',
        });
      }
    }
  }

  res.json({ received: true });
});

export const getMyPayments = asyncHandler(async (req: Request, res: Response) => {
  const filter =
    req.user!.role === 'provider' ? { provider: req.user!.id } : { customer: req.user!.id };

  const payments = await Payment.find(filter)
    .populate({
      path: 'booking',
      select: 'bookingDate timeSlot status service',
      populate: { path: 'service', select: 'title category' },
    })
    .sort({ createdAt: -1 });

  res.json({ success: true, payments });
});
