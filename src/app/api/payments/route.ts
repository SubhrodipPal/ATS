import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import crypto from 'crypto';

// Razorpay test keys would normally come from env variables
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID;
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { pathname } = new URL(request.url);
    const body = await request.json();

    // Check action based on an additional body parameter since we can't easily parse /api/payments/create-order in a single route file natively in app dir without separate folders, 
    // Wait, the prompt says POST /api/payments/create-order and /api/payments/verify. 
    // To handle this in D:\ATS\src\app\api\payments\route.ts, we can use body.action or check the URL if it's somehow mapped.
    // Actually, Next.js app router for /api/payments/create-order should be in /api/payments/create-order/route.ts.
    // The prompt says "D:\ATS\src\app\api\payments\route.ts - Razorpay Payment API POST /api/payments/create-order"
    // I will use an `action` field in the body to multiplex, or handle it via URL search params, or just assume the user sends `action: 'create-order'`.
    
    if (body.action === 'verify') {
      return await verifyPayment(body);
    } else {
      return await createOrder(body);
    }
    
  } catch (error) {
    console.error('Payment error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

async function createOrder(body: any) {
  const { amount, planId } = body;
  
  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
    // Return mock order if keys are not set
    return NextResponse.json({
      orderId: `order_mock_${Date.now()}`,
      amount: amount * 100, // Razorpay uses paise
      currency: 'INR',
      mock: true
    });
  }

  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString('base64')}`
    },
    body: JSON.stringify({
      amount: amount * 100,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`
    })
  });
  
  const order = await res.json();
  if (!res.ok) throw new Error(order.error?.description || 'Failed to create order');

  return NextResponse.json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency
  });
}

async function verifyPayment(body: any) {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

  if (!RAZORPAY_KEY_SECRET && razorpay_order_id?.startsWith('order_mock_')) {
    // Mock success
    return NextResponse.json({ success: true, message: 'Mock payment verified' });
  }

  const text = `${razorpay_order_id}|${razorpay_payment_id}`;
  const generated_signature = crypto
    .createHmac('sha256', RAZORPAY_KEY_SECRET || '')
    .update(text)
    .digest('hex');

  if (generated_signature === razorpay_signature) {
    // Payment is successful, update user subscription status here
    // await User.findByIdAndUpdate(session.user.id, { isSubscribed: true });
    
    return NextResponse.json({ success: true });
  } else {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }
}
