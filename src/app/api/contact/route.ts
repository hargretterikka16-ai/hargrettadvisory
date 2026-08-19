import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

type Inquiry = {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  businessName?: unknown;
  website?: unknown;
  businessStage?: unknown;
  serviceInterest?: unknown;
  engagementType?: unknown;
  challenge?: unknown;
  contactMethod?: unknown;
  referralSource?: unknown;
  consent?: unknown;
  companyWebsite?: unknown;
};

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const requests = new Map<string, number[]>();

function clean(value: unknown, max = 500) {
  return typeof value === 'string' ? value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max) : '';
}

function allowedOrigin(request: NextRequest) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
    return Boolean(host) && new URL(origin).host === host;
  } catch {
    return false;
  }
}

function rateLimited(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  const recent = (requests.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return true;
  recent.push(now);
  requests.set(ip, recent);
  return false;
}

function invalid(message: string) {
  return NextResponse.json({ message }, { status: 400 });
}

export async function POST(request: NextRequest) {
  if (!allowedOrigin(request)) return NextResponse.json({ message: 'This request was not accepted.' }, { status: 403 });
  if (rateLimited(request)) return NextResponse.json({ message: 'Too many requests. Please wait a few minutes and try again.' }, { status: 429 });

  let body: Inquiry;
  try {
    body = await request.json() as Inquiry;
  } catch {
    return invalid('Please submit the form again.');
  }

  if (clean(body.companyWebsite)) return NextResponse.json({ message: 'Thank you.' }, { status: 200 });

  const inquiry = {
    fullName: clean(body.fullName, 120),
    email: clean(body.email, 254).toLowerCase(),
    phone: clean(body.phone, 60),
    businessName: clean(body.businessName, 160),
    website: clean(body.website, 500),
    businessStage: clean(body.businessStage, 100),
    serviceInterest: clean(body.serviceInterest, 180),
    engagementType: clean(body.engagementType, 100),
    challenge: clean(body.challenge, 3000),
    contactMethod: clean(body.contactMethod, 50),
    referralSource: clean(body.referralSource, 200),
  };

  if (inquiry.fullName.length < 2) return invalid('Please provide your full name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) return invalid('Please provide a valid email address.');
  if (!inquiry.businessStage || !inquiry.serviceInterest || !inquiry.engagementType || !inquiry.contactMethod) return invalid('Please complete all required selections.');
  if (inquiry.challenge.length < 20) return invalid('Please provide a brief description of at least 20 characters.');
  if (body.consent !== true) return invalid('Please acknowledge the privacy notice.');

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL || 'ermanagement11@consultant.com';

  if (!apiKey || !from) {
    console.error('Consultation email delivery is not configured.');
    return NextResponse.json({ message: 'Consultation requests are temporarily unavailable. Please try again shortly.' }, { status: 503 });
  }

  const text = [
    'New Hargrett & Co. Advisory consultation request',
    '',
    `Name: ${inquiry.fullName}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone || 'Not provided'}`,
    `Business / Company: ${inquiry.businessName || 'Not provided'}`,
    `Website: ${inquiry.website || 'Not provided'}`,
    `Business Stage: ${inquiry.businessStage}`,
    `Service of Interest: ${inquiry.serviceInterest}`,
    `Preferred Engagement: ${inquiry.engagementType}`,
    `Preferred Contact Method: ${inquiry.contactMethod}`,
    `How They Heard About Us: ${inquiry.referralSource || 'Not provided'}`,
    '',
    'Business Challenge:',
    inquiry.challenge,
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'hargrett-advisory-contact-form/1.0',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: inquiry.email,
        subject: `Consultation Request — ${inquiry.fullName}`,
        text,
      }),
    });

    if (!response.ok) {
      console.error('Email provider rejected consultation request:', response.status);
      return NextResponse.json({ message: 'We could not send your request at this time. Please try again shortly.' }, { status: 502 });
    }
  } catch (error) {
    console.error('Email provider request failed:', error);
    return NextResponse.json({ message: 'We could not send your request at this time. Please try again shortly.' }, { status: 502 });
  }

  return NextResponse.json({ message: 'Thank you. Your consultation request has been received. We will review the information provided and follow up where appropriate.' });
}
