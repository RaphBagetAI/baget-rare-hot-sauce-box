import { NextResponse } from 'next/server';

// Dummy in-memory subscriber storage for prototype
const subscribers = new Set();

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ message: 'Invalid email address' }, { status: 400 });
    }

    if (subscribers.has(email)) {
      return NextResponse.json({ message: 'Email already subscribed' }, { status: 409 });
    }

    // Save subscriber (in-memory for prototype)
    subscribers.add(email);

    // TODO: Integrate with mail service or CRM here

    return NextResponse.json({ message: 'Subscribed successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
